import { useState } from "react";
import "./App.css";
import { questions, answers } from "./quest";

export type Question = {
  id: number;
  text: string;
};

export type Answer = {
  questionId: number;
  text: string;
};

type Result = {
  question: string;
  selected: string;
  correct: string;
  isCorrect: boolean;
};

/* ================= UTILS ================= */
function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ================= APP ================= */
export default function App() {
  const [shuffledQuestions] = useState<Question[]>(() =>
    shuffleArray(questions)
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [showResults, setShowResults] = useState(false);

  /* ========= RESULT VIEW ========= */
  if (showResults || index >= shuffledQuestions.length) {
    const answered = results.filter(Boolean);
    const correct = answered.filter(r => r.isCorrect);
    const wrong = answered.filter(r => !r.isCorrect);

    return (
      <div className="card">
        <h2>📊 Results</h2>
        <p>Answered: {answered.length}</p>

        <h3>✅ Correct ({correct.length})</h3>
        {correct.map((r, i) => (
          <p key={i}>
            <strong>{r.question}</strong><br />
            {r.correct}
          </p>
        ))}

        <h3>❌ Wrong ({wrong.length})</h3>
        {wrong.map((r, i) => (
          <p key={i}>
            <strong>{r.question}</strong><br />
            Your answer: {r.selected}<br />
            Correct answer: {r.correct}
          </p>
        ))}

        <button
          onClick={() => setShowResults(false)}
          style={{ marginTop: "16px" }}
        >
          Back to Quiz
        </button>
      </div>
    );
  }

  /* ========= QUESTION VIEW ========= */
  const question = shuffledQuestions[index];
  const correctAnswer = answers.find(a => a.questionId === question.id)!;

  const options = shuffleArray([
    correctAnswer.text,
    ...shuffleArray(
      answers.filter(a => a.questionId !== question.id)
    )
      .slice(0, 3)
      .map(a => a.text),
  ]);

  const previousAnswer = results[index]?.selected;

  function handleAnswer(selected: string) {
    const newResult: Result = {
      question: question.text,
      selected,
      correct: correctAnswer.text,
      isCorrect: selected === correctAnswer.text,
    };

    setResults(prev => {
      const updated = [...prev];
      updated[index] = newResult;
      return updated;
    });

    setIndex(prev => prev + 1);
  }

  function goBack() {
    if (index === 0) return;
    setIndex(prev => prev - 1);
  }

  return (
    <div className="card">
      <h2>{question.text}</h2>

      {options.map(option => {
        const isSelected = option === previousAnswer;

        return (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            style={{
              display: "block",
              margin: "8px 0",
              border: isSelected ? "2px solid green" : "1px solid #ccc",
              backgroundColor: isSelected ? "#e6ffe6" : "white",
            }}
          >
            {option}
          </button>
        );
      })}

      <div style={{ marginTop: "16px" }}>
        <button onClick={goBack} disabled={index === 0}>
          ⬅ Go Back
        </button>

        <button
          onClick={() => setShowResults(true)}
          style={{ marginLeft: "8px", background: "#444" }}
        >
          View Results Now
        </button>
      </div>

      <p>
        Question {index + 1} / {shuffledQuestions.length}
      </p>
    </div>
  );
}
