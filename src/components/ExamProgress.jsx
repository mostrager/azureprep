import React from 'react';
export default function ExamProgress({current,total,answered}) {
 const pct=Math.round(answered/total*100);
 return <div className="progress-wrap"><div className="progress-meta"><span>Question {current} of {total}</span><span>{answered} answered · {total-answered} remaining</span></div><div className="progress-track"><div className="progress-fill" style={{width:`${pct}%`}}/></div></div>;
}