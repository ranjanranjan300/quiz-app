<?php

/*====================================
Database Configuration to run this site Locally using XAMPP 
=====================================*/

$host = getenv('DB_HOST') ?: "localhost";
$dbname = getenv('DB_NAME') ?: "Your_DB_Name";
$username = getenv('DB_USER') ?: "root";
$password = getenv('DB_PASS') !== false ? getenv('DB_PASS') : "";

$conn = @new mysqli(
    $host,
    $username,
    $password,
    $dbname
);

if ($conn->connect_error) {
    error_log("Database Connection Error: " . $conn->connect_error);
    if (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false) {
        header('Content-Type: application/json');
        echo json_encode(["success" => false, "message" => "Database connection error"]);
    } else {
        die("Database connection failed. Please try again later.");
    }
    exit;
}

$conn->set_charset("utf8mb4");

?>
