import fs from 'node:fs';
import { createExam } from '../src/utils/randomize.js';
import { scoreExam } from '../src/utils/scoring.js';
const bank = JSON.parse(fs.readFileSync('src/data/questions.json','utf8'));
for (let run=0; run<20; run++) {
  const exam = createExam(bank, 60);
  if (exam.length !== 60) throw new Error('Exam is not exactly 60 questions.');
  if (new Set(exam.map(q=>q.id)).size !== 60) throw new Error('Duplicate question in exam.');
  const domains = new Set(exam.map(q=>q.domain));
  if (domains.size !== 3) throw new Error('Exam does not cover all three domains.');
  for (const q of exam) if (!q.options.some(o=>o.label===q.correctAnswer)) throw new Error(`Correct answer lost for ${q.id}.`);
  const allCorrect = Object.fromEntries(exam.map(q=>[q.id,q.correctAnswer]));
  const score = scoreExam(exam,allCorrect);
  if (score.correct !== 60 || score.percentage !== 100 || score.unanswered !== 0) throw new Error('Scoring smoke test failed.');
}
console.log('PASS: 20 randomized 60-question exams; unique questions; all domains; answer labels retained; scoring.');
