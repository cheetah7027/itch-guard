import React from 'react';

const ProblemCard = ({ problem, category, theme, span, onClick }) => {
  return (
    <div className={`problem-card ${theme} ${span}`} onClick={onClick}>
      <div className="card-header">
        <span className="category-badge">{category}</span>
        <div className="icon-button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>
      </div>
      <p className="problem-text">{problem}</p>
    </div>
  );
};

export default ProblemCard;
