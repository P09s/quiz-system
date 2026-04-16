const LETTERS = ["A", "B", "C", "D"];

function Results({ result, onRetake, onHome }) {
  const { score, total, answers, questions, timeTaken } = result;
  const pct = Math.round((score / total) * 100);

  const grade = pct >= 80 ? "A" : pct >= 60 ? "B" : pct >= 40 ? "C" : "F";
  const gradeMsg = { A: "Excellent! 🎉", B: "Good Job! 👍", C: "Keep Practicing 💪", F: "Need Improvement 📚" };

  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;
  const timeStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

  return (
    <div>
      <div className="result-hero">
        <div className="score-big" style={{ color: grade === "A" ? "var(--correct)" : grade === "B" ? "var(--accent)" : grade === "C" ? "var(--warning)" : "var(--wrong)" }}>
          {pct}%
        </div>
        <div className="score-label">{score} out of {total} correct</div>
        <div className={`grade-badge grade-${grade}`}>{gradeMsg[grade]}</div>
      </div>

      <div className="stats-row">
        <div className="stat-box">
          <div className="stat-val" style={{ color: "var(--correct)" }}>{score}</div>
          <div className="stat-lbl">CORRECT</div>
        </div>
        <div className="stat-box">
          <div className="stat-val" style={{ color: "var(--wrong)" }}>{total - score}</div>
          <div className="stat-lbl">WRONG</div>
        </div>
        <div className="stat-box">
          <div className="stat-val" style={{ color: "var(--warning)" }}>{timeStr}</div>
          <div className="stat-lbl">TIME TAKEN</div>
        </div>
      </div>

      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 16 }}>Review Answers</div>

      {questions.map((q, i) => {
        const userAns = answers[q.id];
        const isCorrect = userAns === q.correct;
        return (
          <div key={q.id} className={`review-item ${isCorrect ? "correct" : "wrong"}`}>
            <div className="review-q">Q{i + 1}. {q.question}</div>
            <div className="review-ans">
              {userAns !== undefined ? (
                <>
                  <div className={isCorrect ? "review-correct" : "review-wrong"}>
                    Your answer: {LETTERS[userAns]}. {q.options[userAns]}
                    {isCorrect ? " ✓" : " ✗"}
                  </div>
                  {!isCorrect && (
                    <div className="review-correct">
                      Correct: {LETTERS[q.correct]}. {q.options[q.correct]}
                    </div>
                  )}
                </>
              ) : (
                <div style={{ color: "var(--text-muted)" }}>— Not answered</div>
              )}
            </div>
          </div>
        );
      })}

      <div className="flex gap-3 mt-4">
        <button className="btn btn-primary" onClick={onRetake}>Retake Quiz</button>
        <button className="btn btn-ghost" onClick={onHome}>Back to Home</button>
      </div>
    </div>
  );
}

export default Results;
