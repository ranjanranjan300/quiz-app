// Timer variables
let totalSeconds = 0;
let timerInterval = null;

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

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
}

// Auto submit
function autoSubmitQuiz() {

    alert("Time is over.");

    submitQuiz();

}