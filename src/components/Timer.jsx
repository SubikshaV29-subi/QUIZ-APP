import React, { useState, useEffect, useRef } from 'react';
import './Timer.css';

const Timer = ({ duration, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const timerRef = useRef(null);

  useEffect(() => {
    setTimeLeft(duration);
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [duration, onTimeUp]);

  const getTimerColor = () => {
    if (timeLeft > 15) return 'green';
    if (timeLeft > 7) return 'orange';
    return 'red';
  };

  return (
    <div className="timer">
      <div className="timer-label">Time Left:</div>
      <div className="timer-circle">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="#f0f0f0"
            strokeWidth="4"
          />
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke={getTimerColor()}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${(timeLeft / duration) * 226} 226`}
            transform="rotate(-90 40 40)"
          />
        </svg>
        <div className="timer-text" style={{ color: getTimerColor() }}>
          {timeLeft}s
        </div>
      </div>
    </div>
  );
};

export default Timer;