import React, { useState } from "react";
import Question from "./components/Question";

const testQuestion = {
  id: 1,
  prompt: "lorem testum",
  answers: ["choice 1", "choice 2", "choice 3", "choice 4"],
  correctIndex: 0
};

function App() {
  const [answeredCorrectly, setAnsweredCorrectly] = useState(null);

  function handleAnswered(isCorrect) {
    // for example, isCorrect will be false when time runs out
    setAnsweredCorrectly(isCorrect);
    // maybe load next question, etc.
  }

  return (
    <div className="App">
      <Question question={testQuestion} onAnswered={handleAnswered} />
      {answeredCorrectly === false && <p>Time is up!</p>}
    </div>
  );
}

export default App;