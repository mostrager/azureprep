import React, { useEffect, useState } from 'react';
import questions from './data/questions.json';
import Navbar from './components/Navbar.jsx';
import Exam from './pages/Exam.jsx';
import Review from './pages/Review.jsx';
import ResultsDashboard from './components/ResultsDashboard.jsx';

import { createExam } from './utils/randomize.js';
import { scoreExam } from './utils/scoring.js';
import {
    getHistory,
    saveAttempt,
    clearHistory,
    getActiveExam,
    saveActiveExam,
    clearActiveExam
} from './utils/storage.js';
import { validateQuestionBank } from './utils/validation.js';

export default function App() {
    const [page, setPage] = useState(() => {
        const requestedPage = location.hash.replace('#', '');

        // The homepage has been removed. Always open on the exam.
        if (!requestedPage || requestedPage === 'home') {
            return 'exam';
        }

        return requestedPage;
    });

    const [history, setHistory] = useState(getHistory);
    const [activeExam, setActiveExam] = useState(getActiveExam);
    const [latest, setLatest] = useState(() => getHistory()[0] ?? null);
    const [reviewAttempt, setReviewAttempt] = useState(null);
    const [error, setError] = useState('');

    // Keep browser navigation synchronized with the application.
    useEffect(() => {
        const onHash = () => {
            const requestedPage = location.hash.replace('#', '');

            // Redirect old homepage links to the exam.
            if (!requestedPage || requestedPage === 'home') {
                setPage('exam');
                return;
            }

            setPage(requestedPage);
        };

        window.addEventListener('hashchange', onHash);

        return () => {
            window.removeEventListener('hashchange', onHash);
        };
    }, []);

    // Validate the question bank on startup.
    useEffect(() => {
        const errors = validateQuestionBank(questions);

        if (errors.length) {
            setError(
                `Question bank validation failed: ${errors.slice(0, 3).join(' ')}`
            );
        }
    }, []);

    function navigate(next) {
        // Prevent navigation back to the removed homepage.
        const destination = next === 'home' ? 'exam' : next;

        location.hash = destination;
        setPage(destination);
    }

    function startExam() {
        const exam = {
            id: crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random()}`,
            startedAt: new Date().toISOString(),
            questions: createExam(questions, 60),
            answers: {}
        };

        setActiveExam(exam);
        saveActiveExam(exam);
        setLatest(null);

        navigate('exam');
    }

    function answerQuestion(id, label) {
        setActiveExam(prev => {
            if (!prev) return prev;

            const next = {
                ...prev,
                answers: {
                    ...prev.answers,
                    [id]: label
                }
            };

            saveActiveExam(next);
            return next;
        });
    }

    function submitExam() {
        if (!activeExam) return;

        const score = scoreExam(
            activeExam.questions,
            activeExam.answers
        );

        const attempt = {
            ...activeExam,
            completedAt: new Date().toISOString(),
            score
        };

        saveAttempt(attempt);

        setHistory(getHistory());
        setLatest(attempt);
        setReviewAttempt(attempt);
        setActiveExam(null);

        clearActiveExam();
        navigate('results');
    }

    function clearAll() {
        if (
            window.confirm(
                'Delete all saved exam attempts from this browser? This cannot be undone.'
            )
        ) {
            clearHistory();
            setHistory([]);
            setReviewAttempt(null);
            setLatest(null);
        }
    }

    function selectAttempt(attempt) {
        setReviewAttempt(attempt);
    }

    return (
        <div className="app">
        <Navbar
        page={page}
        navigate={navigate}
        hasActive={!!activeExam}
        />

        {error && (
            <div className="error-banner">
            {error}
            </div>
        )}

        {page === 'exam' && (
            activeExam ? (
                <>
                <div className="question-bank-badge">
                <span className="bank-indicator"></span>
                500-question AZ-900 practice bank
                </div>

                <Exam
                exam={activeExam}
                onAnswer={answerQuestion}
                onSubmit={submitExam}
                onExit={() => {
                    if (
                        window.confirm(
                            'Exit this exam? Your progress will be saved on this device.'
                        )
                    ) {
                        navigate('exam');
                    }
                }}
                />
                </>
            ) : (
                <main className="page-shell">
                <div className="question-bank-badge">
                <span className="bank-indicator"></span>
                500-question AZ-900 practice bank
                </div>

                <div className="empty-state panel">
                <h2>AZ-900 Practice Exam</h2>

                <p className="muted">
                Test your knowledge with a randomized 60-question
                practice exam drawn from the 500-question bank.
                </p>

                <button
                className="btn btn-primary"
                onClick={startExam}
                >
                Start practice exam
                </button>

                {history.length > 0 && (
                    <p className="muted">
                    You have completed {history.length} practice
                    {history.length === 1 ? ' exam' : ' exams'}.
                    </p>
                )}
                </div>
                </main>
            )
        )}

        {page === 'results' && latest && (
            <ResultsDashboard
            attempt={latest}
            onReview={() => navigate('review')}
            onNew={startExam}
            onHome={() => navigate('exam')}
            />
        )}

        {page === 'review' && (
            <Review
            history={history}
            attempt={reviewAttempt}
            onSelectAttempt={selectAttempt}
            onClear={clearAll}
            />
        )}
        <section className="resource-center page-shell">
        <div className="resource-heading">
        <span className="eyebrow">KEEP LEARNING</span>
        <h2>Additional Study Resources</h2>
        <p className="muted">
        Strengthen your Azure knowledge with these additional
        AZ-900 learning resources.
        </p>
        </div>

        <div className="resource-buttons">
        <a
        className="btn btn-secondary resource-btn"
        href="https://az-900-notes.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        >
        <span className="resource-icon">📚</span>
        <span>
        <strong>AZ-900 Study Notes</strong>
        <small>Independent study resource ↗</small>
        </span>
        </a>

        <a
        className="btn btn-primary resource-btn"
        href="https://learn.microsoft.com/en-us/training/courses/az-900t00#course-syllabus"
        target="_blank"
        rel="noopener noreferrer"
        >
        <span className="resource-icon">☁️</span>
        <span>
        <strong>Microsoft Learn</strong>
        <small>Official AZ-900 learning path ↗</small>
        </span>
        </a>
        </div>
        </section>
        </div>
    );
}
