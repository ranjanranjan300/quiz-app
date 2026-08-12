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

renderGradeBadge(parseFloat(result.percentage) || 0);

function renderGradeBadge(score) {
    let text = "";
    let css = "";
    let icon = "";

    if (score >= 90) {
        text = "Outstanding Performance!";
        css = "grade-outstanding";
        icon = "fa-trophy";
    } else if (score >= 75) {
        text = "Excellent Job!";
        css = "grade-excellent";
        icon = "fa-medal";
    } else if (score >= 60) {
        text = "Good Effort!";
        css = "grade-good";
        icon = "fa-thumbs-up";
    } else {
        text = "Keep Practicing!";
        css = "grade-needs-improvement";
        icon = "fa-seedling";
    }

    const badgeContainer = document.getElementById("gradeBadgeContainer");
    if (badgeContainer) {
        badgeContainer.innerHTML = `
            <div class="grade-badge ${css}">
                <i class="fa-solid ${icon}"></i>
                <span>${text}</span>
            </div>
        `;
    }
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