import React, { useState, useEffect } from 'react';
import Quiz from './components/Quiz';
import Results from './components/Results';
import './App.css';

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [quizConfig, setQuizConfig] = useState({
    difficulty: 'easy',
    category: '9', // General Knowledge default
    numQuestions: 5
  });

  const categories = [
    { id: '9', name: 'General Knowledge' },
    { id: '17', name: 'Science & Nature' },
    { id: '18', name: 'Computers' },
    { id: '19', name: 'Mathematics' },
    { id: '22', name: 'Geography' },
    { id: '23', name: 'History' },
    { id: '27', name: 'Animals' },
    { id: '10', name: 'Books' },
    { id: '11', name: 'Film' },
    { id: '12', name: 'Music' },
    { id: '15', name: 'Video Games' },
    { id: '20', name: 'Mythology' }
  ];

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedConfig = localStorage.getItem('quizConfig');
    if (savedConfig) {
      setQuizConfig(JSON.parse(savedConfig));
    }
  }, []);

  useEffect(() => {
    // Save preferences to localStorage
    localStorage.setItem('quizConfig', JSON.stringify(quizConfig));
  }, [quizConfig]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setQuizFinished(false);
    setScore(0);
  };

  const handleQuizComplete = (finalScore, total) => {
    setScore(finalScore);
    setTotalQuestions(total);
    setQuizFinished(true);
    setQuizStarted(false);
    
    // Save high score
    const highScore = localStorage.getItem('highScore') || 0;
    const percentage = Math.round((finalScore / total) * 100);
    if (percentage > highScore) {
      localStorage.setItem('highScore', percentage);
    }
  };

  const handleRestart = () => {
    setQuizFinished(false);
    setScore(0);
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'General Knowledge';
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 Quiz Master</h1>
        <p>Test your knowledge with our interactive quiz!</p>
        {!quizStarted && !quizFinished && localStorage.getItem('highScore') && (
          <div className="high-score">
            🏆 Personal Best: {localStorage.getItem('highScore')}%
          </div>
        )}
      </header>

      <main className="app-main">
        {!quizStarted && !quizFinished ? (
          <div className="setup-screen">
            <h2>Configure Your Quiz</h2>
            
            <div className="config-section">
              <div className="config-item">
                <label htmlFor="category">Category:</label>
                <select
                  id="category"
                  value={quizConfig.category}
                  onChange={(e) => setQuizConfig({...quizConfig, category: e.target.value})}
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <div className="category-description">
                  {getCategoryName(quizConfig.category)} questions
                </div>
              </div>

              <div className="config-item">
                <label htmlFor="difficulty">Difficulty:</label>
                <select
                  id="difficulty"
                  value={quizConfig.difficulty}
                  onChange={(e) => setQuizConfig({...quizConfig, difficulty: e.target.value})}
                >
                  <option value="easy">Easy ⭐</option>
                  <option value="medium">Medium ⭐⭐</option>
                  <option value="hard">Hard ⭐⭐⭐</option>
                </select>
                <div className="difficulty-description">
                  {quizConfig.difficulty === 'easy' && 'Perfect for beginners!'}
                  {quizConfig.difficulty === 'medium' && 'Challenge yourself!'}
                  {quizConfig.difficulty === 'hard' && 'For true experts!'}
                </div>
              </div>

              <div className="config-item">
                <label htmlFor="numQuestions">Number of Questions:</label>
                <select
                  id="numQuestions"
                  value={quizConfig.numQuestions}
                  onChange={(e) => setQuizConfig({...quizConfig, numQuestions: parseInt(e.target.value)})}
                >
                  <option value="5">5 Questions (Quick)</option>
                  <option value="10">10 Questions (Standard)</option>
                  <option value="15">15 Questions (Extended)</option>
                  <option value="20">20 Questions (Marathon)</option>
                </select>
                <div className="time-estimate">
                  Estimated time: {quizConfig.numQuestions * 0.5} minutes
                </div>
              </div>
            </div>

            <button className="start-btn" onClick={handleStartQuiz}>
              🚀 Start Quiz
            </button>

            <div className="instructions">
              <h3>How to Play:</h3>
              <ul>
                <li>⏱️ Each question has a 30-second timer</li>
                <li>✅ Choose the correct answer</li>
                <li>📊 Track your score in real-time</li>
                <li>⏭️ Skip questions you don't know</li>
              </ul>
            </div>
          </div>
        ) : quizStarted ? (
          <Quiz 
            config={quizConfig}
            onComplete={handleQuizComplete}
          />
        ) : (
          <Results 
            score={score}
            totalQuestions={totalQuestions}
            onRestart={handleRestart}
            config={quizConfig}
            categoryName={getCategoryName(quizConfig.category)}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>
          Built with React • 
          <a 
            href="https://opentdb.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="api-link"
          >
            Powered by Open Trivia Database
          </a>
        </p>
        <p className="copyright">
          © {new Date().getFullYear()} Quiz Master • Made with ❤️ for learning
        </p>
      </footer>
    </div>
  );
}

export default App;