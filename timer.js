export const MODES = {
  focus: { label: "Focus", durationSeconds: 25 * 60 },
  short: { label: "Short break", durationSeconds: 5 * 60 },
  long: { label: "Long break", durationSeconds: 15 * 60 },
};

export function getRemainingSeconds(remainingAtStart, startedAt, now) {
  if (startedAt === null) {
    return Math.max(0, Math.ceil(remainingAtStart));
  }

  const elapsedSeconds = (now - startedAt) / 1000;
  return Math.max(0, Math.ceil(remainingAtStart - elapsedSeconds));
}

export function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
