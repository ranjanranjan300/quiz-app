/*==========================================================
    Professional Quiz Portal
    Result Page
===========================================================*/

//==========================================================
// Load Result
//==========================================================

const result = JSON.parse(sessionStorage.getItem("quizResult"));

if (!result) {

    alert("No result found.");

    window.location.href = "index.php";

}

//==========================================================
// Populate Summary
//==========================================================

document.getElementById("percentage").innerText =
    result.percentage + "%";

document.getElementById("progressBar").style.width =
    result.percentage + "%";

document.getElementById("totalQuestions").innerText =
    result.totalQuestions;

document.getElementById("answered").innerText =
    result.answered;

document.getElementById("unanswered").innerText =
    result.unanswered;

document.getElementById("correct").innerText =
    result.correct;

document.getElementById("incorrect").innerText =
    result.incorrect;

document.getElementById("time").innerText =
    result.timeConsumed;


//==========================================================
// Build Question Palette
//==========================================================

buildPalette();

function buildPalette() {

    let html = "";

    result.questions.forEach((question, index) => {

        const userAnswer =
            result.answers[question.id];

        const correctAnswer =
            question.answers.find(a => a.correct == 1);

        let css = "skipped";

        if (userAnswer) {

            if (userAnswer == correctAnswer.id) {

                css = "correct";

            } else {

                css = "wrong";

            }

        }

        html += `

            <div
                class="palette-item ${css}"
                onclick="scrollToQuestion(${index})">

                ${index + 1}

            </div>

        `;

    });

    document.getElementById("palette").innerHTML = html;

}



//==========================================================
// Build Question Review
//==========================================================

renderReview();

function renderReview() {

    const container =
        document.getElementById("questionReview");

    let html = "";

    result.questions.forEach((question, index) => {

        const userAnswer =
            result.answers[question.id];

        const correctAnswer =
            question.answers.find(
                a => a.correct == 1
            );

        let status = "Skipped";
        let statusClass = "skipped";

        if (userAnswer) {

            if (userAnswer == correctAnswer.id) {

                status = "Correct";

                statusClass = "correct";

            }
            else {

                status = "Incorrect";

                statusClass = "wrong";

            }

        }

        html += `

        <div
            class="review-card ${statusClass}"
            id="question-${index}">

            <div class="review-header">

                <h3>

                    Question ${index + 1}

                </h3>

                <span>

                    ${status}

                </span>

            </div>

            <div class="question-text">

                ${question.question}

            </div>

        `;

        question.answers.forEach(answer => {

            let css = "";

            let badge = "";

            // Correct answer
            if (answer.id == correctAnswer.id) {

                css = "correct-answer";

                badge =
                    "<span class='badge correct-badge'>Correct Answer</span>";

            }

            // Wrong selected answer
            if (
                answer.id == userAnswer &&
                answer.id != correctAnswer.id
            ) {

                css = "wrong-answer";

                badge =
                    "<span class='badge wrong-badge'>Your Answer</span>";

            }

            // Correct selected answer
            if (
                answer.id == userAnswer &&
                answer.id == correctAnswer.id
            ) {

                css = "correct-answer";

                badge =
                    "<span class='badge your-badge'>Your Answer ✓</span>";

            }

            html += `

            <div class="answer ${css}">

                ${answer.answer}

                ${badge}

            </div>

            `;

        });

        html += `

        </div>

        `;

    });

    container.innerHTML = html;

}


//==========================================================
// Scroll To Question
//==========================================================

function scrollToQuestion(index) {

    document
        .getElementById("question-" + index)
        .scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

}


//==========================================================
// Restart Quiz
//==========================================================

function restartQuiz() {

    window.location.href =
        "exam.php?quiz=" + result.quizId;

}


//==========================================================
// Home
//==========================================================

function goHome() {

    window.location.href =
        "index.php";

}