import { useState, useEffect, useCallback } from "react";

const LETTERS = ["A", "B", "C", "D"];

function QuizAttempt({ questions, onComplete, config }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [timeLeft, setTimeLeft] = useState(config.timePerQuestion * 60);
  const [questionTimer, setQuestionTimer] = useState(config.timePerQuestion * 60);
  const [submitted, setSubmitted] = useState(false);

  const shuffled = useState(() => {
    const arr = config.randomize ? [...questions].sort(() => Math.random() - 0.5) : [...questions];
    return arr.slice(0, Math.min(config.count, arr.length));
  })[0];

  const total = shuffled.length;

  const handleSubmit = useCallback(() => {
    if (submitted) return;
    setSubmitted(true);
    let score = 0;
    shuffled.forEach((q) => {
      if (answers[q.id] === q.correct) score++;
    });
    onComplete({ score, total, answers, questions: shuffled, timeTaken: config.timePerQuestion * 60 - timeLeft });
  }, [submitted, shuffled, answers, onComplete, config.timePerQuestion, timeLeft]);

  // Global timer
  useEffect(() => {
    if (config.timerMode !== "total" || submitted) return;
    if (timeLeft <= 0) { handleSubmit(); return; }
    const t = setTimeout(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, config.timerMode, submitted, handleSubmit]);

  // Per-question timer
  useEffect(() => {
    if (config.timerMode !== "perQuestion" || submitted) return;
    if (questionTimer <= 0) {
      if (currentIndex < total - 1) {
        setCurrentIndex((i) => i + 1);
        setQuestionTimer(config.timePerQuestion * 60);
      } else {
        handleSubmit();
      }
      return;
    }
    const t = setTimeout(() => setQuestionTimer((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [questionTimer, config.timerMode, config.timePerQuestion, submitted, currentIndex, total, handleSubmit]);

  // Reset question timer on nav
  useEffect(() => {
    if (config.timerMode === "perQuestion") setQuestionTimer(config.timePerQuestion * 60);
  }, [currentIndex, config.timerMode, config.timePerQuestion]);

  const q = shuffled[currentIndex];
  const answered = answers[q.id] !== undefined;
  const isRevealed = revealed[q.id];

  const handleAnswer = (idx) => {
    if (isRevealed) return;
    setAnswers({ ...answers, [q.id]: idx });
    if (config.showInstant) setRevealed({ ...revealed, [q.id]: true });
  };

  const progressPct = ((currentIndex + (answered ? 1 : 0)) / total) * 100;

  const displayTimer = config.timerMode === "total" ? timeLeft : config.timerMode === "perQuestion" ? questionTimer : null;
  const timerClass = displayTimer !== null
    ? displayTimer < 10 ? "critical" : displayTimer < 30 ? "urgent" : ""
    : "";

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m > 0 ? `${m}:${sec.toString().padStart(2, "0")}` : `${sec}s`;
  };

  const getOptionClass = (idx) => {
    if (!isRevealed) return answers[q.id] === idx ? "selected" : "";
    if (idx === q.correct) return "correct-ans";
    if (answers[q.id] === idx && idx !== q.correct) return "wrong-ans";
    return "";
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div>
      {/* Header bar */}
      <div className="quiz-header-bar">
        <div className="progress-info">
          Question <span>{currentIndex + 1}</span> of <span>{total}</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          Answered <span>{answeredCount}</span>
        </div>

        {displayTimer !== null && (
          <div className={`timer ${timerClass}`}>
            ⏱ {formatTime(displayTimer)}
            {config.timerMode === "perQuestion" && (
              <span style={{ fontSize: 11, opacity: 0.6, marginLeft: 6 }}>/ question</span>
            )}
          </div>
        )}

        <button
          className="btn btn-danger btn-sm"
          onClick={handleSubmit}
          disabled={answeredCount === 0}
        >
          Submit Quiz
        </button>
      </div>

      {/* Progress bar */}
      <div className="progress-bar-wrap">
        <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {/* Question */}
      <div className="card">
        <div className="question-number">Question {currentIndex + 1} · {q.category}</div>
        <div className="question-text-big">{q.question}</div>

        <div className="options-grid">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              className={`option-btn ${getOptionClass(idx)}`}
              onClick={() => handleAnswer(idx)}
              disabled={isRevealed}
            >
              <span className="option-letter">{LETTERS[idx]}</span>
              {opt}
            </button>
          ))}
        </div>

        {isRevealed && (
          <div style={{ marginTop: 18, padding: "12px 16px", background: "rgba(6,214,160,0.08)", borderRadius: 8, border: "1px solid rgba(6,214,160,0.2)", fontFamily: "var(--font-mono)", fontSize: 13 }}>
            {answers[q.id] === q.correct
              ? "✅ Correct! Well done."
              : `❌ Wrong. Correct answer: ${q.options[q.correct]}`}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="quiz-nav">
        <button
          className="btn btn-ghost"
          onClick={() => setCurrentIndex((i) => i - 1)}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>

        <div className="question-dots">
          {shuffled.map((sq, i) => (
            <div
              key={sq.id}
              className={`question-dot ${i === currentIndex ? "current" : ""} ${answers[sq.id] !== undefined ? "answered" : ""}`}
              onClick={() => setCurrentIndex(i)}
              title={`Q${i + 1}`}
            />
          ))}
        </div>

        {currentIndex < total - 1 ? (
          <button
            className="btn btn-primary"
            onClick={() => setCurrentIndex((i) => i + 1)}
          >
            Next →
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleSubmit}>
            Finish 🏁
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizAttempt;
