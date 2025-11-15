const display = document.getElementById("display");
const inputMinutes = document.getElementById("inputMinutes");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const stopwatchDisplay = document.getElementById("stopwatchDisplay");
const swStartBtn = document.getElementById("swStartBtn");
const swPauseBtn = document.getElementById("swPauseBtn");
const swResetBtn = document.getElementById("swResetBtn");

let timerId = null;
let remaining = 0;

let stopwatchId = null;
let elapsedMs = 0;
let stopwatchAnchor = 0;

function format(time) {
  const mins = String(Math.floor(time / 60)).padStart(2, "0");
  const secs = String(time % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function formatStopwatch(ms) {
  const mins = String(Math.floor(ms / 60000)).padStart(2, "0");
  const secs = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
  const centis = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${mins}:${secs}.${centis}`;
}

function updateDisplay() {
  display.textContent = format(remaining);
}

function updateStopwatchDisplay() {
  stopwatchDisplay.textContent = formatStopwatch(elapsedMs);
}

function setTimerButtons(running) {
  startBtn.disabled = running;
  pauseBtn.disabled = !running;
  resetBtn.disabled = remaining === 0;
}

function setStopwatchButtons(running) {
  swStartBtn.disabled = running;
  swPauseBtn.disabled = !running;
  swResetBtn.disabled = elapsedMs === 0 && !running;
}

startBtn.addEventListener("click", () => {
  const minutes = parseInt(inputMinutes.value, 10);
  if (!timerId) {
    remaining = isNaN(minutes) ? 0 : minutes * 60;
    updateDisplay();
    setTimerButtons(true);
    timerId = setInterval(() => {
      if (remaining > 0) {
        remaining--;
        updateDisplay();
      } else {
        clearInterval(timerId);
        timerId = null;
        alert("時間になりました！");
        setTimerButtons(false);
      }
    }, 1000);
  }
});

pauseBtn.addEventListener("click", () => {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    setTimerButtons(false);
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  remaining = parseInt(inputMinutes.value, 10) * 60 || 0;
  updateDisplay();
  setTimerButtons(false);
});

swStartBtn.addEventListener("click", () => {
  if (!stopwatchId) {
    stopwatchAnchor = Date.now() - elapsedMs;
    stopwatchId = setInterval(() => {
      elapsedMs = Date.now() - stopwatchAnchor;
      updateStopwatchDisplay();
    }, 10);
    setStopwatchButtons(true);
  }
});

swPauseBtn.addEventListener("click", () => {
  if (stopwatchId) {
    clearInterval(stopwatchId);
    stopwatchId = null;
    setStopwatchButtons(false);
  }
});

swResetBtn.addEventListener("click", () => {
  clearInterval(stopwatchId);
  stopwatchId = null;
  elapsedMs = 0;
  updateStopwatchDisplay();
  setStopwatchButtons(false);
});

updateDisplay();
updateStopwatchDisplay();
