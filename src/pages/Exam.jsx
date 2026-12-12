import React, { useEffect, useMemo, useState } from 'react';

import ExamProgress from '../components/ExamProgress.jsx';
import QuestionCard from '../components/QuestionCard.jsx';
import QuestionNavigation from '../components/QuestionNavigation.jsx';

export default function Exam({ exam, onAnswer, onSubmit, onExit }) {
    const [current, setCurrent] = useState(0);
    const [confirm, setConfirm] = useState(false);

    const q = exam.questions[current];

    const answered = useMemo(
        () => Object.keys(exam.answers).length,
                             [exam.answers]
    );

    const total = exam.questions.length;
    const unanswered = total - answered;

    // Keyboard navigation.
    useEffect(() => {
        const fn = e => {
            if (e.key === 'ArrowRight') {
                setCurrent(v => Math.min(total - 1, v + 1));
            }

            if (e.key === 'ArrowLeft') {
                setCurrent(v => Math.max(0, v - 1));
            }

            // Escape opens the exit confirmation.
            if (e.key === 'Escape') {
                onExit();
            }
        };

        window.addEventListener('keydown', fn);

        return () => {
            window.removeEventListener('keydown', fn);
        };
    }, [total, onExit]);

    return (
        <main className="page-shell exam-shell">

        {/* Exam header */}
        <div className="exam-top">
        <div>
        <span className="eyebrow">AZ-900 SIMULATED EXAM</span>
        <h1>Practice exam</h1>

        <div className="question-bank-badge">
        <span className="bank-indicator"></span>
        Randomized from a 500-question test bank
        </div>
        </div>

        <button
        className="btn btn-quiet"
        onClick={onExit}
        >
        Exit exam
        </button>
        </div>

        {/* Exam progress */}
        <ExamProgress
        current={current + 1}
        total={total}
        answered={answered}
        />

        {/* Main exam layout */}
        <div className="exam-layout">

        <div className="exam-main">

        <QuestionCard
        question={q}
        selected={exam.answers[q.id] ?? null}
        onSelect={label => onAnswer(q.id, label)}
        />

        {/* Previous / Next controls */}
        <div className="exam-controls">

        <button
        className="btn btn-secondary"
        disabled={current === 0}
        onClick={() => setCurrent(v => v - 1)}
        >
        ← Previous
        </button>

        <div className="control-right">
        {current < total - 1 ? (
            <button
            className="btn btn-primary"
            onClick={() => setCurrent(v => v + 1)}
            >
            Next question →
            </button>
        ) : (
            <button
            className="btn btn-primary"
            onClick={() => setConfirm(true)}
            >
            Finish exam
            </button>
        )}
        </div>
        </div>

        {/* Mobile submission button */}
        <div className="submit-mobile">
        <button
        className="btn btn-outline"
        onClick={() => setConfirm(true)}
        >
        Finish exam
        </button>
        </div>
        </div>

        {/* Question navigation sidebar */}
        <aside>
        <QuestionNavigation
        questions={exam.questions}
        answers={exam.answers}
        current={current}
        onSelect={setCurrent}
        />

        <div className="submit-panel panel">
        <strong>Ready to finish?</strong>

        <p className="muted small">
        You can submit at any time, even with unanswered questions.
        </p>

        <button
        className="btn btn-primary full"
        onClick={() => setConfirm(true)}
        >
        Finish exam
        </button>

        <div className="exam-answer-summary">
        <span>{answered} answered</span>
        <span>{unanswered} remaining</span>
        </div>
        </div>
        </aside>
        </div>

        {/* Submission confirmation modal */}
        {confirm && (
            <div className="modal-backdrop">
            <div
            className="modal panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-title"
            >
            <span className="eyebrow">SUBMIT EXAM</span>

            <h2 id="submit-title">
            Ready to submit?
            </h2>

            {unanswered > 0 ? (
                <p>
                You have{' '}
                <strong>
                {unanswered} unanswered{' '}
                {unanswered === 1 ? 'question' : 'questions'}
                </strong>
                . You can go back and answer them, or submit now.
                </p>
            ) : (
                <p>
                You have answered all {total} questions.
                You are ready to submit your exam.
                </p>
            )}

            <div className="action-row">
            <button
            className="btn btn-secondary"
            onClick={() => setConfirm(false)}
            >
            Keep working
            </button>

            <button
            className="btn btn-primary"
            onClick={onSubmit}
            >
            Submit exam
            </button>
            </div>
            </div>
            </div>
        )}
        </main>
    );
}
