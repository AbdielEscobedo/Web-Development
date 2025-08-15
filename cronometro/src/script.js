// Estado
let breakLength = 5;
let sessionLength = 25;
let timeLeft = sessionLength * 60;
let running = false;
let intervalId = null;
let isSession = true;

// Elementos
const breakLengthEl = document.getElementById("break-length");
const sessionLengthEl = document.getElementById("session-length");
const timeLeftEl = document.getElementById("time-left");
const timerLabel = document.getElementById("timer-label");
const beep = document.getElementById("beep");

// Formato mm:ss
function formatTime(sec) {
  const m = Math.floor(Math.max(sec, 0) / 60);
  const s = Math.max(sec, 0) % 60;
  return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
}

// Actualiza display
function updateDisplay() {
  breakLengthEl.textContent = breakLength;
  sessionLengthEl.textContent = sessionLength;
  timeLeftEl.textContent = formatTime(timeLeft);
}

// Cambia label
function setLabel() {
  timerLabel.textContent = isSession ? "Session" : "Break";
}

// Reset total
function resetClock() {
  clearInterval(intervalId);
  running = false;
  breakLength = 5;
  sessionLength = 25;
  timeLeft = sessionLength * 60;
  isSession = true;
  setLabel();
  beep.pause();
  beep.currentTime = 0;
  updateDisplay();
}

// Start / Stop
function startStop() {
  if (running) {
    clearInterval(intervalId);
    running = false;
    return;
  }

  running = true;
  intervalId = setInterval(() => {
    timeLeft--;

    if (timeLeft === 0) {
      updateDisplay(); // mostrar 00:00
      beep.currentTime = 0;
      beep.play();
    }

    if (timeLeft < 0) {
      // Cambiar de fase
      if (isSession) {
        timeLeft = breakLength * 60;
        isSession = false;
      } else {
        timeLeft = sessionLength * 60;
        isSession = true;
      }
      setLabel();
      updateDisplay();
    } else {
      updateDisplay();
    }
  }, 1000);
}

// Incrementar / decrementar
function changeBreak(delta) {
  if (running) return;
  const next = breakLength + delta;
  if (next < 1 || next > 60) return;
  breakLength = next;
  if (!isSession) timeLeft = breakLength * 60;
  updateDisplay();
}

function changeSession(delta) {
  if (running) return;
  const next = sessionLength + delta;
  if (next < 1 || next > 60) return;
  sessionLength = next;
  if (isSession) timeLeft = sessionLength * 60;
  updateDisplay();
}

// Listeners
document.getElementById("break-increment").addEventListener("click", () => changeBreak(1));
document.getElementById("break-decrement").addEventListener("click", () => changeBreak(-1));
document.getElementById("session-increment").addEventListener("click", () => changeSession(1));
document.getElementById("session-decrement").addEventListener("click", () => changeSession(-1));

document.getElementById("reset").addEventListener("click", resetClock);
document.getElementById("start_stop").addEventListener("click", startStop);

// Init
setLabel();
updateDisplay();
