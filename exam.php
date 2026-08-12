<?php

require_once "config/database.php";

$quizId = isset($_GET['quiz'])
    ? intval($_GET['quiz'])
    : 0;

if ($quizId <= 0) {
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

    <title>Online Examination</title>

    <link rel="stylesheet" href="assets/css/style.css">

    <link rel="stylesheet" href="assets/css/exam.css">

    <link rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

</head>

<body>

<header class="exam-header">

    <div class="logo">

        <i class="fa-solid fa-graduation-cap"></i>

        Quiz Mania

    </div>

   

</header>

<div class="exam-container">

    <!-- LEFT SIDE -->

    <div class="exam-left">

        <div id="questionContainer">

            Loading Questions...

        </div>
        

    </div>

    <!-- RIGHT SIDE -->

    <div class="exam-right">

        <h3>

            Question Palette

        </h3>

        <div id="palette">

        </div>

        

        <button
            id="submitBtn"
            class="btn btn-danger">

            <i class="fa-solid fa-paper-plane"></i>

            Submit Quizz

        </button>


    </div>

</div>

<script>

const quizId = <?= $quizId ?>;
const quizTimer = 0; // Timer is read from API response (response.timer)

</script>

<script src="assets/js/api.js"></script>

<script src="assets/js/timer.js"></script>

<script src="assets/js/exam.js"></script>

</body>

</html>