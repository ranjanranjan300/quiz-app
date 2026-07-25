<?php

require_once "config/database.php";

$categoryId = isset($_GET['category'])
    ? intval($_GET['category'])
    : 0;

if ($categoryId <= 0) {
    header("Location: index.php");
    exit;
}

?>

<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Available Quizzes</title>

    <link rel="stylesheet" href="assets/css/style.css">

    <link rel="stylesheet" href="assets/css/responsive.css">

    <link rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

</head>

<body>

<header class="header">

    <div class="container">

        <div class="logo">

            <i class="fa-solid fa-graduation-cap"></i>

            Professional Quiz Portal

        </div>

    </div>

</header>

<section class="hero">

    <div class="container">

        <a href="index.php" class="back-btn">

            <i class="fa-solid fa-arrow-left"></i>

            Back to Categories

        </a>

        <h1>

            Available Quizzes

        </h1>

        <p>

            Select any quiz to begin your exam.

        </p>

    </div>

</section>

<section class="container">

    <div
        id="quizContainer"
        class="grid">

        <!-- Quizzes Loaded Here -->

    </div>

</section>

<script>

const categoryId = <?= $categoryId ?>;

</script>

<script src="assets/js/api.js"></script>

<script src="assets/js/quizzes.js"></script>

</body>

</html>