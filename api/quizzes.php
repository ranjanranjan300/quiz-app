<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Content-Type: application/json");

require_once("../config/database.php");

if (!isset($_GET['category'])) {
    echo json_encode([
        "success" => false,
        "message" => "Category ID is required"
    ], JSON_PRETTY_PRINT);
    exit;
}

$categoryId = intval($_GET['category']);

$stmt = $conn->prepare("
SELECT
    id,
    title,
    description,
    question_ids,
    options
FROM
    wp_aysquiz_quizes
WHERE
    quiz_category_id = ?
AND
    published = 1

");

$stmt->bind_param("i", $categoryId);
$stmt->execute();

$result = $stmt->get_result();

$quizzes = [];

while ($row = $result->fetch_assoc()) {

    $questionCount = 0;

    if (!empty($row["question_ids"])) {
        $ids = array_filter(explode(",", $row["question_ids"]));
        $questionCount = count($ids);
    }

    $quizzes[] = [
        "id" => (int)$row["id"],
        "title" => $row["title"],
        "description" => $row["description"],
        "question_count" => $questionCount,
        "question_ids" => $row["question_ids"]
    ];
}

echo json_encode([
    "success" => true,
    "count" => count($quizzes),
    "data" => $quizzes
], JSON_PRETTY_PRINT);

$conn->close();