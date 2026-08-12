// =====================================
// Professional Quiz Portal
// Quizzes Page
// =====================================

let quizzes = [];

// ----------------------------
// Load Quizzes
// ----------------------------
document.addEventListener("DOMContentLoaded", () => {

    loadQuizzes();

});

// ----------------------------
// Fetch Quizzes
// ----------------------------
async function loadQuizzes() {

    const container = document.getElementById("quizContainer");
    if (container) {
        container.innerHTML = `
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
        `;
    }

    try {

        const response = await getJSON(
            API.quizzes + "?category=" + categoryId
        );

        if (!response || !response.success) {

            if (container) {
                container.innerHTML = `
                    <div class="empty">
                        No quizzes found.
                    </div>
                `;
            }

            return;

        }

        quizzes = response.data;

        renderQuizzes(quizzes);

    }
    catch (error) {

        console.error(error);

        if (container) {
            container.innerHTML = `
                <div class="empty">
                    Unable to connect to server.
                </div>
            `;
        }

    }

}

// ----------------------------
// Render Quiz Cards
// ----------------------------
function renderQuizzes(data) {

    let html = "";

    data.forEach(quiz => {

        html += `

        <div class="quiz-card">

            <h2>${quiz.title}</h2>

        <!--     <p>Module: ${quiz.description ?? ""}</p>  Commented out -->

            <div class="quiz-info">

                <span class="badge">

                    <i class="fa-solid fa-list-check"></i>

                    ${quiz.question_count} Ques.
                    

                </span>
                 <span class="badge">

                    <i class="fa-solid fa-clock"></i>

                    
                    ${quiz.timer/60} Min

                </span>

            </div>

            <br>

            <button
                class="btn"
                onclick="startQuiz(${quiz.id})">

                <i class="fa-solid fa-play"></i>

                Start Quiz

            </button>

        </div>

        `;

    });

    document.getElementById("quizContainer").innerHTML = html;

}

// ----------------------------
// Start Quiz
// ----------------------------
function startQuiz(quizId) {

    window.location.href = "exam.php?quiz=" + quizId;

}