import fs from 'node:fs';
import path from 'node:path';
const file = path.resolve('src/data/questions.json');
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));
const errors = [];
const allowed = new Set(['Cloud concepts','Azure architecture and services','Azure management and governance']);
const ids = new Set(), stems = new Set();
for (const [i,q] of questions.entries()) {
  const n = i + 1;
  if (!q.id || ids.has(q.id)) errors.push(`Q${n}: missing/duplicate ID`); ids.add(q.id);
  if (!allowed.has(q.domain)) errors.push(`Q${n}: invalid domain ${q.domain}`);
  if (!q.question?.trim()) errors.push(`Q${n}: empty question`);
  const expected = q.type === 'true-false' ? 2 : 4;
  if (!Array.isArray(q.options) || q.options.length !== expected) errors.push(`Q${n}: expected ${expected} options`);
  const labels = q.options?.map(o=>o.label) ?? [];
  if (new Set(labels).size !== labels.length || q.options?.some(o=>!o.text?.trim())) errors.push(`Q${n}: duplicate label or empty option`);
  if (!labels.includes(q.correctAnswer)) errors.push(`Q${n}: invalid correct answer`);
  if (!q.explanation?.trim()) errors.push(`Q${n}: missing explanation`);
  if (stems.has(q.question)) errors.push(`Q${n}: duplicate question stem`); stems.add(q.question);
}
const counts = Object.fromEntries([...allowed].map(d=>[d,questions.filter(q=>q.domain===d).length]));
const types = {multipleChoice:questions.filter(q=>q.type==='multiple-choice').length,trueFalse:questions.filter(q=>q.type==='true-false').length};
console.log(`Imported: ${questions.length}/500`);
console.log('Domains:', counts);
console.log('Types:', types);
if (questions.length !== 500) errors.push(`Expected 500 questions, found ${questions.length}`);
if (errors.length) { console.error(`FAILED (${errors.length} issues):\n${errors.join('\n')}`); process.exit(1); }
console.log('PASS: IDs, domains, question text, options, correct answers, explanations, and duplicate stems.');
