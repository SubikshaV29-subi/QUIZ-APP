import React, { useState, useEffect } from 'react';
import './Question.css';

const Question = ({ question, onAnswer, questionNumber }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [shuffledAnswers, setShuffledAnswers] = useState([]);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    // Combine correct and incorrect answers, then shuffle
    const allAnswers = [
      ...question.incorrect_answers,
      question.correct_answer
    ];
    
    // Fisher-Yates shuffle algorithm
    for (let i = allAnswers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
    }
    
    setShuffledAnswers(allAnswers);
    setSelectedAnswer(null);
    setAnswered(false);
  }, [question]);

  const handleAnswerClick = (answer) => {
    if (answered) return;
    
    setSelectedAnswer(answer);
    setAnswered(true);
    
    const isCorrect = answer === question.correct_answer;
    
    // Delay to show feedback before moving to next question
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };

  const getAnswerClassName = (answer) => {
    if (!answered) return '';
    
    if (answer === question.correct_answer) {
      return 'correct';
    }
    
    if (answer === selectedAnswer && answer !== question.correct_answer) {
      return 'incorrect';
    }
    
    return '';
  };

  return (
    <div className="question-container">
      <div className="question-header">
        <h3>Question #{questionNumber}</h3>
        <span className="difficulty-badge">
          {question.difficulty}
        </span>
        <span className="category-badge">
          {question.category}
        </span>
      </div>

      <div className="question-text">
        <h2>{question.question}</h2>
      </div>

      <div className="answers-grid">
        {shuffledAnswers.map((answer, index) => (
          <button
            key={index}
            className={`answer-btn ${getAnswerClassName(answer)}`}
            onClick={() => handleAnswerClick(answer)}
            disabled={answered}
          >
            <span className="option-letter">
              {String.fromCharCode(65 + index)}.
            </span>
            {answer}
            {answered && answer === question.correct_answer && (
              <span className="check-mark">✓</span>
            )}
            {answered && answer === selectedAnswer && answer !== question.correct_answer && (
              <span className="cross-mark">✗</span>
            )}
          </button>
        ))}
      </div>

      {answered && (
        <div className="feedback">
          {selectedAnswer === question.correct_answer ? (
            <div className="correct-feedback">
              ✅ Correct! Well done!
            </div>
          ) : (
            <div className="incorrect-feedback">
              ❌ Incorrect. The correct answer is: {question.correct_answer}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Question;