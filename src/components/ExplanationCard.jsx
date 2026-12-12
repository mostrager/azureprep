import React from 'react';
export default function ExplanationCard({question,selected}) {
 const correct=selected===question.correctAnswer;
 const chosen=question.options.find(o=>o.label===selected);
 const answer=question.options.find(o=>o.label===question.correctAnswer);
 return <div className="explanation"><div className={`result-banner ${selected==null?'neutral':correct?'good':'bad'}`}>{selected==null?'Not answered':correct?'Correct answer':'Incorrect answer'}</div><p><strong>Your answer:</strong> {chosen?chosen.text:'No answer selected'}</p><p><strong>Correct answer:</strong> {answer?.text}</p><div className="explanation-copy"><strong>Explanation</strong><p>{question.explanation}</p></div></div>;
}