// Timer variables
let totalSeconds = 0;
let initialSeconds = 0;
let timerInterval = null;

function formatTime(seconds) {
    const safeSeconds = Math.max(0, parseInt(seconds) || 0);
    const minutes = Math.floor(safeSeconds / 60);
    const remainingSeconds = safeSeconds % 60;

    return String(minutes).padStart(2, "0") + ":" + String(remainingSeconds).padStart(2, "0");
}

// Set timer from API response
function setQuizTimer(seconds) {
    totalSeconds = parseInt(seconds) || 0;
    initialSeconds = totalSeconds;

    // If timer is disabled (0), hide timer and don't start countdown
    if (totalSeconds <= 0) {
        const timerElement = document.getElementById("timer");
        if (timerElement) {
            timerElement.style.display = "none";
        }
        return;
    }

    const timerElement = document.getElementById("timer");
    if (timerElement) {
        timerElement.style.display = "block";
    }

    startTimer();
}

// Start countdown
function startTimer() {

    if (timerInterval) {
        clearInterval(timerInterval);
    }

    updateTimerDisplay();

    timerInterval = setInterval(function () {

        totalSeconds--;

        updateTimerDisplay();

        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            autoSubmitQuiz();
        }

    }, 1000);
}

// Update timer display
function updateTimerDisplay() {

    const timerElement = document.getElementById("timer");

    if (timerElement) {
        timerElement.textContent = formatTime(totalSeconds);
    }
}

function getElapsedTimeDisplay() {
    return formatTime(initialSeconds - totalSeconds);
}

// Stop timer manually (optional)
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Auto submit
function autoSubmitQuiz() {

    alert("Time is over.");

    submitQuiz();
}