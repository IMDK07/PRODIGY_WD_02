let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

function updateDisplay() {
    const time = Date.now() - startTime + elapsedTime;

    const ms = time % 1000;
    const sec = Math.floor(time / 1000) % 60;
    const min = Math.floor(time / 60000) % 60;
    const hr = Math.floor(time / 3600000);

    document.getElementById("display").textContent =
        `${String(hr).padStart(2, "0")}:` +
        `${String(min).padStart(2, "0")}:` +
        `${String(sec).padStart(2, "0")}.` +
        `${String(ms).padStart(3, "0")}`;
}

function startStopwatch() {
    if (timerInterval) return;

    startTime = Date.now();
    timerInterval = setInterval(updateDisplay, 10);
}

function pauseStopwatch() {
    if (!timerInterval) return;

    clearInterval(timerInterval);
    timerInterval = null;
    elapsedTime += Date.now() - startTime;
}

function resetStopwatch() {
    clearInterval(timerInterval);
    timerInterval = null;
    startTime = 0;
    elapsedTime = 0;

    document.getElementById("display").textContent = "00:00:00.000";
    document.getElementById("laps").innerHTML = "";
}

function recordLap() {
    const lap = document.createElement("li");
    lap.textContent = document.getElementById("display").textContent;
    document.getElementById("laps").appendChild(lap);
}