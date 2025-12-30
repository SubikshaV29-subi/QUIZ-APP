import React from 'react';
import './Results.css';

const Results = ({ score, totalQuestions, onRestart, config, categoryName }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getResultMessage = () => {
    if (percentage === 100) return "🎉 Perfect Score! You're a genius!";
    if (percentage >= 90) return "🌟 Outstanding! You really know your stuff!";
    if (percentage >= 80) return "🎯 Excellent work! Impressive knowledge!";
    if (percentage >= 70) return "👍 Great job! You did very well!";
    if (percentage >= 60) return "😊 Good effort! Keep learning!";
    if (percentage >= 50) return "📚 Not bad! Room for improvement!";
    if (percentage >= 40) return "💪 Keep trying! You'll get better!";
    if (percentage >= 30) return "🧠 Challenging quiz, keep practicing!";
    return "🔥 Tough one! Don't give up!";
  };

  const getResultEmoji = () => {
    if (percentage === 100) return "🏆";
    if (percentage >= 80) return "⭐";
    if (percentage >= 60) return "✅";
    if (percentage >= 40) return "📖";
    return "💡";
  };

  const getDifficultyEmoji = (diff) => {
    switch(diff) {
      case 'easy': return '😊';
      case 'medium': return '🤔';
      case 'hard': return '🧠';
      default: return '❓';
    }
  };

  const getScoreColor = (percent) => {
    if (percent >= 80) return '#2ecc71';
    if (percent >= 60) return '#f1c40f';
    if (percent >= 40) return '#e67e22';
    return '#e74c3c';
  };

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="results-header">
          <h2>Quiz Complete! {getResultEmoji()}</h2>
          <div className="results-subtitle">
            You've finished the {categoryName} quiz!
          </div>
        </div>
        
        <div className="score-display">
          <div className="score-circle-container">
            <div 
              className="score-circle" 
              style={{
                background: `conic-gradient(${getScoreColor(percentage)} ${percentage * 3.6}deg, #f0f0f0 0deg)`
              }}
            >
              <div className="score-circle-inner">
                <div className="score-percentage" style={{ color: getScoreColor(percentage) }}>
                  {percentage}%
                </div>
                <div className="score-fraction">
                  {score}/{totalQuestions}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="result-message">
          <h3>{getResultMessage()}</h3>
          <p className="score-description">
            You answered {score} out of {totalQuestions} questions correctly
          </p>
        </div>

        <div className="quiz-summary">
          <h4>📊 Quiz Summary</h4>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Category:</span>
              <span className="summary-value">
                📚 {categoryName}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Difficulty:</span>
              <span className="summary-value">
                {getDifficultyEmoji(config.difficulty)} {config.difficulty.charAt(0).toUpperCase() + config.difficulty.slice(1)}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Questions:</span>
              <span className="summary-value">🔢 {totalQuestions}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Time per Question:</span>
              <span className="summary-value">⏱️ 30 seconds</span>
            </div>
          </div>
        </div>

        <div className="performance-bar">
          <div className="performance-label">Performance</div>
          <div className="performance-meter">
            <div 
              className="performance-fill" 
              style={{ width: `${percentage}%`, backgroundColor: getScoreColor(percentage) }}
            ></div>
          </div>
          <div className="performance-labels">
            <span>Beginner</span>
            <span>Intermediate</span>
            <span>Expert</span>
          </div>
        </div>

        <div className="results-actions">
          <button className="restart-btn" onClick={onRestart}>
            🔄 Play Again
          </button>
          <button 
            className="new-quiz-btn"
            onClick={() => window.location.reload()}
          >
            🎯 New Quiz
          </button>
          <button 
            className="share-btn"
            onClick={() => {
              const shareText = `I scored ${score}/${totalQuestions} (${percentage}%) on the ${categoryName} quiz! 🧠 Try it yourself!`;
              if (navigator.share) {
                navigator.share({
                  title: 'My Quiz Score',
                  text: shareText,
                  url: window.location.href
                });
              } else {
                navigator.clipboard.writeText(shareText);
                alert('Score copied to clipboard! 📋');
              }
            }}
          >
            📤 Share Score
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;