document.addEventListener("DOMContentLoaded",function(){

    loadCategories();

});

async function loadCategories(){

    const response = await getJSON(API.categories);

    if(!response.success){

        return;

    }

    let html="";

    response.data.forEach(category=>{

        html+=`

        <div class="card">

            <i class="fa-solid fa-book-open"></i>

            <h2>${category.title}</h2>

            <p>${category.description ?? ""}</p>

            <button
                class="btn"
                onclick="loadQuizzes(${category.id})">

                Open Category

            </button>

        </div>

        `;

    });

    document.getElementById("categoryContainer").innerHTML=html;

}
async function loadQuizzes(categoryId){

    const response = await getJSON(

        API.quizzes +

        "?category=" +

        categoryId

    );

    if(!response.success){

        return;

    }

    let html="";

    response.data.forEach(quiz=>{

        html+=`

        <div class="quiz-card">

            <h2>

            ${quiz.title}

            </h2>

            <p>

            ${quiz.description ?? ""}

            </p>

            <span class="badge">

            ${quiz.question_count}

            Questions

            </span>

            <br><br>

            <button

            class="btn"

            onclick="startQuiz(${quiz.id})">

            Start Quiz

            </button>

        </div>

        `;

    });

    document.getElementById("quizHeading").style.display="block";

    document.getElementById("quizContainer").innerHTML=html;

    document.getElementById("quizHeading").scrollIntoView({

        behavior:"smooth"

    });

}

let questions = [];
let currentQuestion = 0;
let selectedAnswers = {};

async function startQuiz(quizId) {

    console.log("1. Starting quiz");

    const response = await getJSON(API.questions + "?quiz=" + quizId);

    console.log("2. API Response:", response);

    if (!response.success) {
        alert("Unable to load questions.");
        return;
    }

    questions = response.data;
    currentQuestion = 0;

    console.log("3. Questions loaded:", questions.length);

    const section = document.getElementById("questionSection");
    console.log("4. questionSection =", section);

    const container = document.getElementById("questionContainer");
    console.log("5. questionContainer =", container);

    section.style.display = "block";

    renderQuestion();

    console.log("6. renderQuestion() completed");
}
function renderQuestion() {

    const q = questions[currentQuestion];

    let html = `

    <div class="question-card">

        <h2>
            Question ${currentQuestion + 1} of ${questions.length}
        </h2>

        <h3>${q.question}</h3>

    `;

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
                onchange="saveAnswer(${q.id},${answer.id})">

            ${answer.answer}

        </label>

        `;

    });

    html += `

    <div class="navigation">

        <button
            class="btn"
            onclick="previousQuestion()">

            Previous

        </button>

        <button
            class="btn"
            onclick="nextQuestion()">

            Next

        </button>

    </div>

    </div>

    `;

    document.getElementById("questionContainer").innerHTML = html;

}
function saveAnswer(questionId, answerId){

    selectedAnswers[questionId] = answerId;

}
function previousQuestion(){

    if(currentQuestion > 0){

        currentQuestion--;

        renderQuestion();

    }

}

function nextQuestion(){

    if(currentQuestion < questions.length - 1){

        currentQuestion++;

        renderQuestion();

        return;
    }

    alert("Quiz Finished!");

    console.log(selectedAnswers);

}