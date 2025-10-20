let startTime = 0, updatedTime = 0, difference = 0, timerInterval = null;
let running = false, laps = [];

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsList = document.getElementById("laps");

function formatTime(ms) {
  let milliseconds = parseInt((ms % 1000) / 10, 10);
  let seconds = Math.floor((ms / 1000) % 60);
  let minutes = Math.floor((ms / (1000 * 60)) % 60);
  let hours = Math.floor((ms / (1000 * 60 * 60)) % 24);

  return (
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds) + "." +
    (milliseconds < 10 ? "0" + milliseconds : milliseconds)
  );
}

function updateDisplay() {
  display.textContent = formatTime(difference);
}

function start() {
  if (!running) {
    running = true;
    startTime = Date.now() - difference;
    timerInterval = setInterval(() => {
      difference = Date.now() - startTime;
      updateDisplay();
    }, 10);
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    resetBtn.disabled = false;
    lapBtn.disabled = false;
  }
}

function pause() {
  if (running) {
    running = false;
    clearInterval(timerInterval);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
  }
}

function reset() {
  running = false;
  clearInterval(timerInterval);
  difference = 0;
  updateDisplay();
  laps = [];
  lapsList.innerHTML = "";
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resetBtn.disabled = true;
  lapBtn.disabled = true;
}

function lap() {
  if (running) {
    laps.push(difference);
    const li = document.createElement("li");
    li.textContent = `Lap ${laps.length}: ${formatTime(difference)}`;
    lapsList.appendChild(li);
    lapsList.scrollTop = lapsList.scrollHeight;
  }
}

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);


updateDisplay();
