<?php

header("Content-Type: application/json");

require_once("../config/database.php");

// Only accept POST requests or JSON payloads
$rawInput = file_get_contents("php://input");
$input = json_decode($rawInput, true);

if (!$input) {
    // Fallback to $_POST if form data submitted
    $input = $_POST;
}

$quizId = isset($input["quizId"]) ? intval($input["quizId"]) : 0;
$userAnswers = isset($input["answers"]) && is_array($input["answers"]) ? $input["answers"] : [];
$timeConsumed = isset($input["timeConsumed"]) ? trim($input["timeConsumed"]) : "00:00";

if ($quizId <= 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Valid Quiz ID is required"
    ]);
    exit;
}

try {
    // 1. Fetch Quiz definition
    $stmt = $conn->prepare("
        SELECT id, title, question_ids
        FROM wp_aysquiz_quizes
        WHERE id = ? AND published = 1
    ");

    if (!$stmt) {
        throw new Exception("Database prepare error: " . $conn->error);
    }

    $stmt->bind_param("i", $quizId);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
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
    $idArray = array_filter(array_map('intval', explode(',', $questionIds)), function($id) {
        return $id > 0;
    });

    if (empty($idArray)) {
        echo json_encode([
            "success" => true,
            "data" => [
                "quizId" => $quizId,
                "quizTitle" => $quiz["title"],
                "totalQuestions" => 0,
                "answered" => 0,
                "unanswered" => 0,
                "correct" => 0,
                "incorrect" => 0,
                "percentage" => "0.00",
                "timeConsumed" => $timeConsumed,
                "answers" => (object)[],
                "questions" => []
            ]
        ]);
        exit;
    }

    $cleanIdsStr = implode(',', $idArray);

    // 2. Fetch questions and answers with correctness check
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
    $correctCount = 0;
    $incorrectCount = 0;
    $unansweredCount = 0;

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
        $correctAnswerId = null;

        while ($answer = $answerResult->fetch_assoc()) {
            $ansId = (int)$answer["id"];
            $isCorrect = ((int)$answer["correct"]) === 1;

            if ($isCorrect) {
                $correctAnswerId = $ansId;
            }

            $answers[] = [
                "id" => $ansId,
                "answer" => $answer["answer"],
                "correct" => $isCorrect ? 1 : 0
            ];
        }

        $userSelectedId = isset($userAnswers[$qId]) ? intval($userAnswers[$qId]) : null;

        if ($userSelectedId === null || $userSelectedId <= 0) {
            $unansweredCount++;
        } else if ($correctAnswerId !== null && $userSelectedId === $correctAnswerId) {
            $correctCount++;
        } else {
            $incorrectCount++;
        }

        $questions[] = [
            "id" => $qId,
            "question" => $row["question"],
            "answers" => $answers
        ];
    }

    $answerStmt->close();

    $totalQuestions = count($questions);
    $answeredCount = $totalQuestions - $unansweredCount;
    $percentage = $totalQuestions > 0 ? number_format(($correctCount / $totalQuestions) * 100, 2, '.', '') : "0.00";

    echo json_encode([
        "success" => true,
        "data" => [
            "quizId" => $quizId,
            "quizTitle" => $quiz["title"],
            "totalQuestions" => $totalQuestions,
            "answered" => $answeredCount,
            "unanswered" => $unansweredCount,
            "correct" => $correctCount,
            "incorrect" => $incorrectCount,
            "percentage" => $percentage,
            "timeConsumed" => $timeConsumed,
            "answers" => $userAnswers,
            "questions" => $questions
        ]
    ]);

} catch (Exception $e) {
    error_log("Submit API Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "An error occurred evaluating your quiz"
    ]);
} finally {
    if (isset($conn) && $conn) {
        $conn->close();
    }
}
