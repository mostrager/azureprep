const HISTORY_KEY = 'azureprep.history.v1';
const ACTIVE_KEY = 'azureprep.active.v1';

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
export function getHistory() {
  const value = safeRead(HISTORY_KEY, []);
  return Array.isArray(value) ? value : [];
}
export function saveAttempt(attempt) {
  const history = getHistory().filter(item => item.id !== attempt.id);
  history.unshift(attempt);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
}
export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}
export function saveActiveExam(exam) {
  localStorage.setItem(ACTIVE_KEY, JSON.stringify(exam));
}
export function getActiveExam() {
  const value = safeRead(ACTIVE_KEY, null);
  return value && Array.isArray(value.questions) && value.answers ? value : null;
}
export function clearActiveExam() {
  localStorage.removeItem(ACTIVE_KEY);
}