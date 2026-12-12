export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function sampleWithoutReplacement(items, count, random = Math.random) {
  if (count > items.length) throw new Error(`Cannot select ${count} items from ${items.length}.`);
  return shuffle(items, random).slice(0, count);
}

export function createExam(questions, count = 60) {
  const domains = [...new Set(questions.map(q => q.domain))];
  if (count < domains.length) throw new Error('Exam size must allow at least one question per domain.');
  // Proportional quotas for this 500-question bank: 16 / 23 / 21.
  // The remaining sample is randomized within each domain, then the full exam is shuffled.
  const quotas = {
    'Cloud concepts': 16,
    'Azure architecture and services': 23,
    'Azure management and governance': 21
  };
  const selected = [];
  for (const domain of domains) {
    const pool = questions.filter(q => q.domain === domain);
    const quota = quotas[domain] ?? Math.max(1, Math.floor(count / domains.length));
    selected.push(...sampleWithoutReplacement(pool, quota));
  }
  if (selected.length !== count) {
    const selectedIds = new Set(selected.map(q => q.id));
    const remainder = questions.filter(q => !selectedIds.has(q.id));
    selected.push(...sampleWithoutReplacement(remainder, count - selected.length));
  }
  return shuffle(selected, Math.random).map((question, index) => ({
    ...question,
    examNumber: index + 1,
    options: shuffle(question.options)
  }));
}