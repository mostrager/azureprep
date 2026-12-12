export function validateQuestionBank(questions) {
  const errors = [];
  const ids = new Set();
  const allowedDomains = new Set([
    'Cloud concepts',
    'Azure architecture and services',
    'Azure management and governance'
  ]);
  if (!Array.isArray(questions)) return ['Question bank must be an array.'];
  if (questions.length !== 500) errors.push(`Expected 500 questions; found ${questions.length}.`);
  for (const [i, q] of questions.entries()) {
    const at = `Question ${i + 1}`;
    if (!q.id || ids.has(q.id)) errors.push(`${at}: missing or duplicate ID.`);
    ids.add(q.id);
    if (!allowedDomains.has(q.domain)) errors.push(`${at}: invalid domain "${q.domain}".`);
    if (!q.question?.trim()) errors.push(`${at}: missing question text.`);
    if (!Array.isArray(q.options) || ![2, 4].includes(q.options.length)) errors.push(`${at}: expected 2 (True/False) or 4 options.`);
    if (q.type === 'multiple-choice' && q.options?.length !== 4) errors.push(`${at}: multiple-choice question must have four options.`);
    if (q.type === 'true-false' && q.options?.length !== 2) errors.push(`${at}: True/False question must have two options.`);
    const labels = q.options?.map(o => o.label) ?? [];
    if (new Set(labels).size !== labels.length || q.options?.some(o => !o.text?.trim())) errors.push(`${at}: duplicate labels or empty option.`);
    if (!labels.includes(q.correctAnswer)) errors.push(`${at}: invalid correct answer.`);
    if (!q.explanation?.trim()) errors.push(`${at}: missing explanation.`);
  }
  return errors;
}