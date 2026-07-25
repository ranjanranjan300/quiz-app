<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport"
      content="width=device-width, initial-scale=1.0">

<title>Quiz Result</title>

<link rel="stylesheet"
href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

<link rel="stylesheet"
href="assets/css/result.css">

</head>

<body>

<div class="container">

    <!-- ==========================
         RESULT HEADER
    =========================== -->

    <div class="result-card">

        <h1>

            <i class="fa-solid fa-award fa-1x" style="color: #ff7c03 ;"></i>

            Quiz Result

        </h1>

        <div class="circle">

            <span id="percentage">

                0%

            </span>

        </div>

        <div class="progress">

            <div id="progressBar"></div>

        </div>

    </div>

    <!-- ==========================
         SUMMARY
    =========================== -->

    <div class="summary-grid">

        <div class="box total">

            <h2 id="totalQuestions">0</h2>

            <p>Total Questions</p>

        </div>

        <div class="box answered">

            <h2 id="answered">0</h2>

            <p>Attempted</p>

        </div>

        <div class="box skipped">

            <h2 id="unanswered">0</h2>

            <p>Skipped</p>

        </div>

        <div class="box correct">

            <h2 id="correct">0</h2>

            <p>Correct</p>

        </div>

        <div class="box wrong">

            <h2 id="incorrect">0</h2>

            <p>Incorrect</p>

        </div>

        <div class="box time">

            <h2 id="time">00:00</h2>

            <p>Time Taken</p>

        </div>

    </div>

    <!-- ==========================
         QUESTION PALETTE
    =========================== -->

    <div class="panel">

        <h2>

            <i class="fa-solid fa-table-cells"></i>

            Question Palette

        </h2>

        <div id="palette">

        </div>

    </div>

    <!-- ==========================
         QUESTION REVIEW
    =========================== -->

    <div class="panel">

        <h2>

            <i class="fa-solid fa-list-check"></i>

            Question Review

        </h2>

        <div id="questionReview">

        </div>

    </div>

    <!-- ==========================
         BUTTONS
    =========================== -->

    <div class="buttons">

        <button onclick="restartQuiz()">

            Restart Quiz

        </button>

        <button onclick="window.print()">

            Print Result

        </button>

        <button onclick="goHome()">

            Home

        </button>

    </div>

</div>

<script src="assets/js/result.js"></script>

</body>

</html>