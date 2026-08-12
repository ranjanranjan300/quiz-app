<?php

header('Content-Type: application/json');

require_once("../config/database.php");

try {
    $sql = "
    SELECT
        id,
        title,
        description,
        published,
        icon
    FROM
        wp_aysquiz_quizcategories
    WHERE
        published = 1
     AND id IN (1, 2, 3, 4)
    ";

    $result = $conn->query($sql);

    if (!$result) {
        throw new Exception("Database query error: " . $conn->error);
    }

    $categories = [];

    while ($row = $result->fetch_assoc()) {
        $categories[] = [
            "id" => (int)$row["id"],
            "title" => $row["title"],
            "description" => $row["description"] ?? "",
            "published" => (bool)$row["published"],
            "icon" => $row["icon"] ?? ""
        ];
    }

    echo json_encode([
        "success" => true,
        "count" => count($categories),
        "data" => $categories
    ]);
} catch (Exception $e) {
    error_log("Categories API Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Unable to load categories"
    ]);
} finally {
    if (isset($conn) && $conn) {
        $conn->close();
    }
}
