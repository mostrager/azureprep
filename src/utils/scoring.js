export function scoreExam(questions, answers) {
  let correct = 0, incorrect = 0, unanswered = 0;
  const domains = {};
  for (const q of questions) {
    const selected = answers[q.id] ?? null;
    const isCorrect = selected === q.correctAnswer;
    if (selected == null) unanswered++;
    else if (isCorrect) correct++;
    else incorrect++;
    if (!domains[q.domain]) domains[q.domain] = { correct: 0, incorrect: 0, unanswered: 0, total: 0 };
    const d = domains[q.domain];
    d.total++;
    if (selected == null) d.unanswered++;
    else if (isCorrect) d.correct++;
    else d.incorrect++;
  }
  return {
    correct, incorrect, unanswered,
    total: questions.length,
    percentage: Math.round((correct / questions.length) * 1000) / 10,
    domains
  };
}