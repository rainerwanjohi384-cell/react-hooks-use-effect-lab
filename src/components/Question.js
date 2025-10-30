import React, { useState, useEffect } from "react";

function Question({ question, onAnswered }) {
  // Destructure the question object
  const { prompt, answers = [] } = question || {};

  const [timeRemaining, setTimeRemaining] = useState(10);

  useEffect(() => {
    if (timeRemaining <= 0) {
      // When timeout hits
      setTimeRemaining(10);
      if (typeof onAnswered === "function") {
        onAnswered(false);
      }
      return;
    }

    const timeoutId = setTimeout(() => {
      setTimeRemaining(prev => prev - 1);
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [timeRemaining, onAnswered]);

  return (
    <div className="question">
      <h2>{prompt}</h2>
      <p>{timeRemaining} seconds remaining</p>
      <ul>
        {answers.map((ans, idx) => (
          <li key={idx}>{ans}</li>
        ))}
      </ul>
    </div>
  );
}

export default Question;