<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

require_once("../config/database.php");

$sql = "
SELECT
    id,
    title,
    description,
    published
FROM
    wp_aysquiz_quizcategories
WHERE
    published = 1
";

$result = $conn->query($sql);

if (!$result) {
    echo json_encode([
        "success" => false,
        "error" => $conn->error
    ]);
    exit;
}

$categories = [];

while ($row = $result->fetch_assoc()) {

    $categories[] = [
        "id" => (int)$row["id"],
        "title" => $row["title"],
        "description" => $row["description"]
    ];
}

echo json_encode([
    "success" => true,
    "count" => count($categories),
    "data" => $categories
], JSON_PRETTY_PRINT);

$conn->close();