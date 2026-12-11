const storageKey = "certification-study-lab-progress";

export function readProgress() {
  try { return JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch { return {}; }
}

export function saveProgress(progress) {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

export function completionFor(progress, certification) {
  const completedIds = progress[certification.id] ?? [];
  const questionList = Array.isArray(certification.questions) ? certification.questions : null;
  const total = questionList ? questionList.length : Number(certification.questions) || 0;
  const completed = questionList
    ? completedIds.filter((id) => questionList.some((question) => question.id === id))
    : completedIds;
  const count = questionList ? completed.length : Math.min(completedIds.length, total);
  const percent = total === 0 ? 0 : Math.min(100, Math.round((count / total) * 100));
  return { completed, count, percent };
}
