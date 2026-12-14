import { formatTime, getRemainingSeconds, MODES } from "./timer.js";

const timerElement = document.querySelector("#timer");
const captionElement = document.querySelector("#timer-caption");
const announcementElement = document.querySelector("#announcement");
const startPauseButton = document.querySelector("#start-pause");
const startPauseLabel = startPauseButton.querySelector("span:last-child");
const startPauseIcon = startPauseButton.querySelector(".button-icon");
const resetButton = document.querySelector("#reset");
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const progressRing = document.querySelector(".ring-progress");

const circumference = 2 * Math.PI * 54;
let currentMode = "focus";
let remainingAtStart = MODES[currentMode].durationSeconds;
let startedAt = null;
let intervalId = null;

progressRing.style.strokeDasharray = String(circumference);

function currentRemainingSeconds(now = Date.now()) {
  return getRemainingSeconds(remainingAtStart, startedAt, now);
}

function updateDisplay() {
  const remaining = currentRemainingSeconds();
  const mode = MODES[currentMode];
  const progress = remaining / mode.durationSeconds;

  timerElement.textContent = formatTime(remaining);
  captionElement.textContent = mode.label.toUpperCase();
  progressRing.style.strokeDashoffset = String(circumference * (1 - progress));
  document.title = `${formatTime(remaining)} · ${mode.label} — Tiny Focus`;

  if (startedAt !== null) {
    startPauseLabel.textContent = "Pause";
    startPauseIcon.textContent = "Ⅱ";
    startPauseButton.setAttribute(
      "aria-label",
      `Pause ${mode.label.toLowerCase()} timer`,
    );
  } else if (remaining < mode.durationSeconds && remaining > 0) {
    startPauseLabel.textContent = "Resume";
    startPauseIcon.textContent = "▶";
    startPauseButton.setAttribute(
      "aria-label",
      `Resume ${mode.label.toLowerCase()} timer`,
    );
  } else {
    startPauseLabel.textContent =
      currentMode === "focus" ? "Start focusing" : "Start break";
    startPauseIcon.textContent = "▶";
    startPauseButton.setAttribute(
      "aria-label",
      `Start ${mode.label.toLowerCase()} timer`,
    );
  }
}

function stopInterval() {
  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }
}

function tick() {
  if (currentRemainingSeconds() <= 0) {
    remainingAtStart = 0;
    startedAt = null;
    stopInterval();
    announcementElement.textContent = `${MODES[currentMode].label} session complete. Take a breath.`;
  }

  updateDisplay();
}

startPauseButton.addEventListener("click", () => {
  announcementElement.textContent = "";

  if (startedAt !== null) {
    remainingAtStart = currentRemainingSeconds();
    startedAt = null;
    stopInterval();
  } else {
    if (remainingAtStart <= 0) {
      remainingAtStart = MODES[currentMode].durationSeconds;
    }
    startedAt = Date.now();
    intervalId = window.setInterval(tick, 250);
  }

  updateDisplay();
});

resetButton.addEventListener("click", () => {
  stopInterval();
  startedAt = null;
  remainingAtStart = MODES[currentMode].durationSeconds;
  announcementElement.textContent = "Timer reset.";
  updateDisplay();
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentMode = button.dataset.mode;
    stopInterval();
    startedAt = null;
    remainingAtStart = MODES[currentMode].durationSeconds;
    announcementElement.textContent = "";
    document.body.dataset.mode = currentMode;

    modeButtons.forEach((modeButton) => {
      const selected = modeButton === button;
      modeButton.classList.toggle("is-selected", selected);
      modeButton.setAttribute("aria-pressed", String(selected));
    });

    updateDisplay();
  });
});

updateDisplay();
