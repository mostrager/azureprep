import React from 'react';
export default function Navbar({ page, navigate, hasActive }) {
  const links = [
    ['exam', 'Practice Exam'],
    ['review', 'Review'],
  ];

  return (
    <header className="topbar">
    <a
    className="brand"
    href="#exam"
    onClick={(e) => {
      e.preventDefault();
      navigate('exam');
    }}
    >
    <span className="brand-mark">A</span>
    <span>
    Azure<span className="brand-light">Prep</span>
    <small>AZ-900 FUNDAMENTALS</small>
    </span>
    </a>

    <nav>
    {links.map(([id, label]) => (
      <button
      key={id}
      className={`nav-link ${page === id ? 'active' : ''}`}
      onClick={() => navigate(id)}
      >
      {label}
      {id === 'exam' && hasActive && <i className="live-dot" />}
      </button>
    ))}
    </nav>

    <a
    className="free-pill github-pill"
    href="https://github.com/mostrager/azureprep"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Star AzurePrep on GitHub"
    >
    ⭐ Star on GitHub
    </a>
    </header>
  );
}
