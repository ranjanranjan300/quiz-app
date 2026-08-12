<?php

header("Content-Type: application/json");

require_once("../config/database.php");

$quizId = isset($_GET["quiz"]) ? intval($_GET["quiz"]) : 0;

if ($quizId <= 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Valid Quiz ID is required"
    ]);
    exit;
}

try {
    $stmt = $conn->prepare("
        SELECT question_ids, options
        FROM wp_aysquiz_quizes
        WHERE id = ? AND published = 1
    ");

    if (!$stmt) {
        throw new Exception("Database prepare error: " . $conn->error);
    }

    $stmt->bind_param("i", $quizId);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows == 0) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "Quiz not found"
        ]);
        exit;
    }

    $quiz = $result->fetch_assoc();
    $stmt->close();

    $questionIds = trim($quiz["question_ids"]);
    $timer = 0;

    if (!empty($quiz["options"])) {
        $options = json_decode($quiz["options"], true);
        if (isset($options["enable_timer"]) && $options["enable_timer"] === "on") {
            $timer = (int)($options["timer"] ?? 0);
        }
    }

    if (empty($questionIds)) {
        echo json_encode([
            "success" => true,
            "count" => 0,
            "timer" => $timer,
            "data" => []
        ]);
        exit;
    }

    // Sanitize list of IDs strictly into integers
    $idArray = array_filter(array_map('intval', explode(',', $questionIds)), function($id) {
        return $id > 0;
    });

    if (empty($idArray)) {
        echo json_encode([
            "success" => true,
            "count" => 0,
            "timer" => $timer,
            "data" => []
        ]);
        exit;
    }

    $cleanIdsStr = implode(',', $idArray);

    $sql = "
        SELECT id, question
        FROM wp_aysquiz_questions
        WHERE id IN ($cleanIdsStr) AND published = 1
        ORDER BY FIELD(id, $cleanIdsStr)
    ";

    $result = $conn->query($sql);
    if (!$result) {
        throw new Exception("Error querying questions: " . $conn->error);
    }

    $questions = [];

    $answerStmt = $conn->prepare("
        SELECT id, answer, correct
        FROM wp_aysquiz_answers
        WHERE question_id = ?
        ORDER BY ordering ASC
    ");

    while ($row = $result->fetch_assoc()) {
        $qId = (int)$row["id"];
        $answerStmt->bind_param("i", $qId);
        $answerStmt->execute();
        $answerResult = $answerStmt->get_result();

        $answers = [];
        while ($answer = $answerResult->fetch_assoc()) {
            $answers[] = [
                "id" => (int)$answer["id"],
                "answer" => $answer["answer"],
                "correct" => (int)$answer["correct"]
            ];
        }

        $questions[] = [
            "id" => $qId,
            "question" => $row["question"],
            "answers" => $answers
        ];
    }

    $answerStmt->close();

    echo json_encode([
        "success" => true,
        "count" => count($questions),
        "timer" => $timer,
        "data" => $questions
    ]);
} catch (Exception $e) {
    error_log("Questions API Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Unable to load questions"
    ]);
} finally {
    if (isset($conn) && $conn) {
        $conn->close();
    }
}
