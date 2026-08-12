/*==========================================================
    Professional Quiz Portal
    File      : exam.js
    Version   : 1.0
    Purpose   : Complete Examination Engine
    Author    : You

    This file controls:
    ✔ Load Questions
    ✔ Display Questions
    ✔ Question Palette
    ✔ Save Answers
    ✔ Timer
    ✔ Navigation
    ✔ Result Calculation

===========================================================*/


//==========================================================
// GLOBAL VARIABLES
//==========================================================

// this Helper Functions are defined in assets/js/helper.js

function escapeHTML(str) {
    if (!str) return "";
    return str.replace(/[&<>"']/g, function (match) {
        const escapeChars = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return escapeChars[match];
    });
}

// Stores all questions received from API
let questions = [];

// Current question index
let currentQuestion = 0;

// Stores selected answers
// Format:
// {
//      questionId : answerId
// }
let selectedAnswers = {};

// Keeps current status of each question
// not-visited
// visited
// answered
// review (future)
let questionStatus = [];

// Prevent duplicate submissions while the result page is opening.
let isSubmitting = false;


//==========================================================
// APPLICATION STARTS HERE
//==========================================================

document.addEventListener("DOMContentLoaded", () => {

    initializeExam();

});



//==========================================================
// Initialize Examination
//==========================================================

async function initializeExam() {

    try {

        await loadQuestions();

    }
    catch (error) {

        console.error(error);

        alert(error.message);

    }

}



//==========================================================
// Load Questions From API
//
// API:
// api/questions.php?quiz=id
//==========================================================

async function loadQuestions() {

    const container = document.getElementById("questionContainer");
    if (container) {
        container.innerHTML = `
            <div class="question-card">
                <div class="skeleton-card" style="height: 40px; margin-bottom: 20px;"></div>
                <div class="skeleton-card" style="height: 120px; margin-bottom: 20px;"></div>
                <div class="skeleton-card" style="height: 50px;"></div>
            </div>
        `;
    }

    const response = await getJSON(

        API.questions + "?quiz=" + quizId

    );

    if (!response || !response.success) {

        if (container) {
            container.innerHTML = `<div class="empty">Unable to load questions.</div>`;
        }

        alert("Questions not found.");

        return;

    }

    //------------------------------------------------------
    // Save Questions
    //------------------------------------------------------

    questions = response.data;


    //------------------------------------------------------
    // Initially every question is Not Visited
    //------------------------------------------------------

    questionStatus = new Array(
        questions.length
    ).fill("not-visited");


    //------------------------------------------------------
    // Start Timer
    //
    // Use the timer value from the API response.
    //------------------------------------------------------

    setQuizTimer(quizTimer || response.timer || 0);


    //------------------------------------------------------
    // Build Question Palette
    //------------------------------------------------------

    buildPalette();


    //------------------------------------------------------
    // Display First Question
    //------------------------------------------------------

    renderQuestion();

}
//==========================================================
// Build Question Palette
//
// Creates:
//
// 1 2 3 4 5
// 6 7 8 9 10
//
//==========================================================

function buildPalette() {

    let html = "";

    questions.forEach((question, index) => {

        html += `

        <button

            id="palette-${index}"

            class="palette-btn"

            onclick="jumpToQuestion(${index})">

            ${index + 1}

        </button>

        `;

    });

    document.getElementById("palette").innerHTML = html;

}



//==========================================================
// Render Current Question
//==========================================================

function renderQuestion() {

    //------------------------------------------------------
    // Current Question Object
    //------------------------------------------------------

    const q = questions[currentQuestion];

    //------------------------------------------------------
    // Update Question Status
    //------------------------------------------------------

    if (questionStatus[currentQuestion] === "not-visited") {

        questionStatus[currentQuestion] = "visited";

    }

    //------------------------------------------------------
    // Build Question HTML
    //------------------------------------------------------

    let html = `

    <div class="question-card">


    <div class="question-header">

         <span>

            Q. ${currentQuestion + 1}/${questions.length}
        </span>
        <span class="timer-icon">

        <i class="fa-regular fa-clock"></i>

        <span id="timer">

            00:00

        </span></span>

            

    </div>

        <h3>

            ${escapeHTML(q.question)}

        </h3>

        

    `;

    //------------------------------------------------------
    // Display Options
    //------------------------------------------------------

    q.answers.forEach(answer => {

        const checked =

            selectedAnswers[q.id] == answer.id

            ? "checked"

            : "";

        html += `

        <label class="option">

            <input

                type="radio"  

                name="answer"

                value="${answer.id}"

                ${checked}

                onchange="saveAnswer(

                    ${q.id},

                    ${answer.id}

                )">

           ${escapeHTML(answer.answer)}

        </label>

        `;

    });

    //------------------------------------------------------
    // Navigation Buttons
    //------------------------------------------------------

   

    html += `

    <div class="navigation">

        <button

            class="btn"

            onclick="previousQuestion()">

            ← Prev

        </button>

        <button
        class="btn btn-danger"
        onclick="submitConfirmation()">

        Submit Quiz

        </button>



        </button>


        <button

            class="btn"

            onclick="nextQuestion()">

            Next →

        </button>

        </div>

    </div>

    `;

    document.getElementById(

        "questionContainer"

    ).innerHTML = html;

    // Rendering a new question recreates the timer element. Restore the
    // current countdown value instead of showing the template's 00:00.
    // This only updates the display; the existing timer interval keeps running.
    updateTimerDisplay();

    //------------------------------------------------------
    // Highlight Current Question
    //------------------------------------------------------

    updatePalette();

}



//==========================================================
// Save Selected Answer
//
// Triggered whenever user selects an option.
//==========================================================

function saveAnswer(questionId, answerId) {

    // Store selected answer
    selectedAnswers[questionId] = answerId;

    // Mark current question as answered
    questionStatus[currentQuestion] = "answered";

    // Refresh palette colors
    updatePalette();

}


//==========================================================
// Previous Question
//==========================================================

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        renderQuestion();

    }

}

//==========================================================
// Next Question
//==========================================================

function nextQuestion() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        renderQuestion();

        return;

    }

    // Last question reached
    submitConfirmation();

}

//==========================================================
// Jump To Question
//
// Called when user clicks palette button.
//==========================================================

function jumpToQuestion(index) {

    currentQuestion = index;

    renderQuestion();

}


//==========================================================
// Update Question Palette
//
// Colors:
//
// Gray   -> Not Visited
// Blue   -> Visited
// Green  -> Answered
// Orange -> Current Question
//==========================================================

function updatePalette() {

    questions.forEach((q, index) => {

        const button = document.getElementById(

            "palette-" + index

        );

        if (!button) return;

        // Remove previous colors
        button.className = "palette-btn";

        // Current Question
        if (index === currentQuestion) {

            button.classList.add("current");

            return;

        }

        switch (questionStatus[index]) {

            case "answered":

                button.classList.add("answered");

                break;

            case "visited":

                button.classList.add("visited");

                break;

            default:

                button.classList.add("not-visited");

        }

    });

}
//==========================================================
// Submit Button Event
//==========================================================

document.getElementById("submitBtn").addEventListener("click", () => {

    submitConfirmation();

});


//==========================================================
// Confirm Before Submitting
//==========================================================

function submitConfirmation() {

    //------------------------------------------------------
    // Count Answered Questions
    //------------------------------------------------------

    const answeredCount = Object.keys(selectedAnswers).length;

    const unansweredCount = questions.length - answeredCount;

    const message =

        `You have answered ${answeredCount} question(s).\n\n` +

        `${unansweredCount} question(s) are still unanswered.\n\n` +

        `Do you want to submit the quiz?`;

    if (confirm(message)) {

        submitQuiz();

    }

}

//==========================================================
// Submit Quiz
//
// Calculates:
// Correct
// Incorrect
// Unanswered
// Percentage
//==========================================================

function submitQuiz() {

    if (isSubmitting) {
        return;
    }

    isSubmitting = true;
    stopTimer();

    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    //------------------------------------------------------
    // Check Every Question
    //------------------------------------------------------

    questions.forEach(question => {

        const userAnswer = selectedAnswers[question.id];

        // User didn't answer
        if (!userAnswer) {

            unanswered++;

            return;

        }

        // Find correct answer
        const correctAnswer = question.answers.find(

            answer => answer.correct == 1

        );

        if (!correctAnswer) {

            return;

        }

        if (userAnswer == correctAnswer.id) {

            correct++;

        }
        else {

            incorrect++;

        }

    });

    //------------------------------------------------------
    // Score
    //------------------------------------------------------

    const total = questions.length;

    const percentage =

        ((correct / total) * 100).toFixed(2);

    //------------------------------------------------------
    // Prepare Result Object
    //------------------------------------------------------

    const result = {

         quizId: quizId,

        totalQuestions: total,

        answered: Object.keys(selectedAnswers).length,

        unanswered: unanswered,

        correct: correct,

        incorrect: incorrect,

        percentage: percentage,

        timeConsumed: getElapsedTimeDisplay(),

        answers: selectedAnswers,

        questions: questions

    };

    //------------------------------------------------------
    // Store Result
    //------------------------------------------------------

    sessionStorage.setItem(

        "quizResult",

        JSON.stringify(result)

    );

    //------------------------------------------------------
    // Redirect
    //------------------------------------------------------

    // Replace the exam entry so the browser Back button cannot restore an
    // already-submitted quiz from its page cache.
    window.location.replace("result.php");

}
