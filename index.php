<?php
require_once "config/database.php";
?>
<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Professional Quiz Portal</title>

    <script>
        const BASE_URL = "<?php echo rtrim(dirname($_SERVER['SCRIPT_NAME']), '/\\'); ?>";
    </script>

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

            <span>Quiz Mania</span>

        </div>

    </div>

</header>

<section class="hero">

    <div class="container">

        <h1>Select Quiz Category</h1>

        <p>
            Practice unlimited quizzes from your Quiz Maker database.
        </p>

        <input
                type="text"
                id="searchBox"
                placeholder="Search category...">

    </div>

</section>

<section class="container">

    <h2 class="section-title">

        Available Categories

    </h2>

    <div
            id="categoryContainer"
            class="grid">

        <!-- Categories will load here -->

    </div>



</section>

<footer>

    <div class="container">

        © <?php echo date("Y"); ?>

        Quiz Mania. All rights reserved.

    </div>

</footer>

<script src="assets/js/api.js"></script>

<script src="assets/js/home.js"></script>

</body>

</html>