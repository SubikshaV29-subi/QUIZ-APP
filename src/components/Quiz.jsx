import React, { useState, useEffect } from 'react';
import Question from './Question';
import Timer from './Timer';
import axios from 'axios';
import './Quiz.css';

const Quiz = ({ config, onComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchQuestions();
  }, [config]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://opentdb.com/api.php?amount=${config.numQuestions}&category=${config.category}&difficulty=${config.difficulty}&type=multiple`
      );
      
      if (response.data.response_code === 0) {
        // Decode HTML entities in questions and answers
        const decodedQuestions = response.data.results.map(q => ({
          ...q,
          question: decodeHTML(q.question),
          correct_answer: decodeHTML(q.correct_answer),
          incorrect_answers: q.incorrect_answers.map(a => decodeHTML(a))
        }));
        setQuestions(decodedQuestions);
      } else {
        setError('Failed to fetch questions. Please try again.');
      }
    } catch (err) {
      setError('Error fetching questions. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onComplete(score + (isCorrect ? 1 : 0), questions.length);
    }
  };

  const handleTimeUp = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onComplete(score, questions.length);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading questions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <p>❌ {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="error-screen">
        <p>No questions available. Please try different settings.</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="score-board">
          <span className="score">Score: {score}</span>
          <span className="question-count">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
        
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="timer-section">
          <Timer 
            key={currentQuestionIndex}
            duration={30}
            onTimeUp={handleTimeUp}
          />
        </div>
      </div>

      <Question
        question={currentQuestion}
        onAnswer={handleAnswer}
        questionNumber={currentQuestionIndex + 1}
      />

      <div className="quiz-footer">
        <button 
          className="skip-btn"
          onClick={() => handleAnswer(false)}
        >
          Skip Question
        </button>
      </div>
    </div>
  );
};

export default Quiz;