<?php

header("Content-Type: application/json");

require_once("../config/database.php");

$categoryId = isset($_GET['category']) ? intval($_GET['category']) : 0;

if ($categoryId <= 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Valid Category ID is required"
    ]);
    exit;
}

try {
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

    if (!$stmt) {
        throw new Exception("Database prepare error: " . $conn->error);
    }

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

        $timer = 0;
        if (!empty($row["options"])) {
            $options = json_decode($row["options"], true);
            if (isset($options["enable_timer"]) && $options["enable_timer"] === "on") {
                $timer = (int)($options["timer"] ?? 0);
            }
        }

        $quizzes[] = [
            "id" => (int)$row["id"],
            "title" => $row["title"],
            "description" => $row["description"] ?? "",
            "question_count" => $questionCount,
            "timer" => $timer
        ];
    }

    $stmt->close();

    echo json_encode([
        "success" => true,
        "count" => count($quizzes),
        "data" => $quizzes
    ]);
} catch (Exception $e) {
    error_log("Quizzes API Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Unable to load quizzes"
    ]);
} finally {
    if (isset($conn) && $conn) {
        $conn->close();
    }
}
