<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Content-Type: application/json");

require_once("../config/database.php");

if (!isset($_GET["quiz"])) {
    echo json_encode([
        "success" => false,
        "message" => "Quiz ID is required"
    ], JSON_PRETTY_PRINT);
    exit;
}

$quizId = intval($_GET["quiz"]);

$stmt = $conn->prepare("
SELECT question_ids
FROM wp_aysquiz_quizes
WHERE id = ?
");

$stmt->bind_param("i", $quizId);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows == 0) {

    echo json_encode([
        "success" => false,
        "message" => "Quiz not found"
    ], JSON_PRETTY_PRINT);

    exit;
}

$quiz = $result->fetch_assoc();

$questionIds = trim($quiz["question_ids"]);

if ($questionIds == "") {

    echo json_encode([
        "success" => true,
        "count" => 0,
        "data" => []
    ], JSON_PRETTY_PRINT);

    exit;
}

$sql = "
SELECT
    id,
    question
    
FROM
    wp_aysquiz_questions
WHERE
    id IN ($questionIds)
AND
    published = 1
ORDER BY
    FIELD(id,$questionIds)
";

$result = $conn->query($sql);

$questions = [];

while ($row = $result->fetch_assoc()) {

    $answerStmt = $conn->prepare("
    SELECT
        id,
        answer,
        correct
    FROM
        wp_aysquiz_answers
    WHERE
        question_id = ?
    ORDER BY
        ordering ASC
    ");

    $answerStmt->bind_param("i", $row["id"]);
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
        "id" => (int)$row["id"],
        "question" => $row["question"],
      
        "answers" => $answers
    ];
}

echo json_encode([
    "success" => true,
    "count" => count($questions),
    "data" => $questions
], JSON_PRETTY_PRINT);

$conn->close();