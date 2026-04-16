import { useState, useEffect } from "react";
import "./App.css";
import QuizCreator from "./components/QuizCreator";
import QuizAttempt from "./components/QuizAttempt";
import Results from "./components/Results";
import Leaderboard from "./components/Leaderboard";
import { defaultQuestions } from "./data/questions";
import { v4 as uuidv4 } from "uuid";

const TABS = ["🏠 Home", "📝 Create", "🏆 Leaderboard"];

function App() {
  const [tab, setTab] = useState(0);
  const [questions, setQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem("quiz_questions");
      return saved ? JSON.parse(saved) : defaultQuestions;
    } catch { return defaultQuestions; }
  });

  const [leaderboard, setLeaderboard] = useState(() => {
    try {
      const saved = localStorage.getItem("quiz_leaderboard");
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [quizState, setQuizState] = useState("home"); // home | playing | results
  const [lastResult, setLastResult] = useState(null);
  const [toast, setToast] = useState(null);

  const [config, setConfig] = useState({
    count: 5,
    timePerQuestion: 1,   // minutes (used as total or per-question)
    timerMode: "total",   // "total" | "perQuestion" | "none"
    randomize: true,
    showInstant: false,
    playerName: "",
  });

  // Persist
  useEffect(() => { localStorage.setItem("quiz_questions", JSON.stringify(questions)); }, [questions]);
  useEffect(() => { localStorage.setItem("quiz_leaderboard", JSON.stringify(leaderboard)); }, [leaderboard]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const handleStartQuiz = () => {
    if (questions.length === 0) return showToast("Add questions first!", "error");
    if (!config.playerName.trim()) return showToast("Enter your name to start", "error");
    setQuizState("playing");
  };

  const handleComplete = (result) => {
    const pct = Math.round((result.score / result.total) * 100);
    const entry = {
      id: uuidv4(),
      name: config.playerName.trim(),
      score: result.score,
      total: result.total,
      pct,
      timeTaken: result.timeTaken,
      timestamp: Date.now(),
    };
    setLeaderboard((prev) => [...prev, entry]);
    setLastResult({ ...result, pct });
    setQuizState("results");
    showToast(`Quiz complete! You scored ${pct}%`, "success");
  };

  const handleRetake = () => {
    setLastResult(null);
    setQuizState("playing");
  };

  const handleHome = () => {
    setLastResult(null);
    setQuizState("home");
  };

  const renderHome = () => (
    <div>
      <div className="home-hero">
        <div className="hero-title">
          Quiz<span className="hl">Master</span> Pro
        </div>
        <div className="hero-sub">// test your knowledge. beat your score. top the board.</div>
      </div>

      <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Configure Your Quiz</div>

        <div className="form-group">
          <label className="form-label">Your Name</label>
          <input
            className="form-input"
            value={config.playerName}
            onChange={(e) => setConfig({ ...config, playerName: e.target.value })}
            placeholder="Enter your name..."
          />
        </div>

        <div className="config-row">
          <div className="form-group">
            <label className="form-label">No. of Questions</label>
            <select
              className="form-select"
              value={config.count}
              onChange={(e) => setConfig({ ...config, count: Number(e.target.value) })}
            >
              {[3, 5, 10, 15, 20].filter((n) => n <= questions.length || n === 3).map((n) => (
                <option key={n} value={Math.min(n, questions.length)}>{Math.min(n, questions.length)} Questions</option>
              ))}
              {!([3, 5, 10, 15, 20].includes(questions.length)) && (
                <option value={questions.length}>All ({questions.length})</option>
              )}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Timer Mode</label>
            <select
              className="form-select"
              value={config.timerMode}
              onChange={(e) => setConfig({ ...config, timerMode: e.target.value })}
            >
              <option value="none">No Timer</option>
              <option value="total">Total Time</option>
              <option value="perQuestion">Per Question</option>
            </select>
          </div>
        </div>

        {config.timerMode !== "none" && (
          <div className="config-row">
            <div className="form-group">
              <label className="form-label">
                {config.timerMode === "total" ? "Total Time (min)" : "Time Per Question (min)"}
              </label>
              <select
                className="form-select"
                value={config.timePerQuestion}
                onChange={(e) => setConfig({ ...config, timePerQuestion: Number(e.target.value) })}
              >
                {[0.5, 1, 2, 3, 5].map((n) => (
                  <option key={n} value={n}>{n < 1 ? "30 seconds" : `${n} min`}</option>
                ))}
              </select>
            </div>
            <div />
          </div>
        )}

        <div style={{ display: "flex", gap: 24, marginBottom: 20 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
            <input
              type="checkbox"
              checked={config.randomize}
              onChange={(e) => setConfig({ ...config, randomize: e.target.checked })}
              style={{ accentColor: "var(--accent)", width: 16, height: 16 }}
            />
            Randomize Questions
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
            <input
              type="checkbox"
              checked={config.showInstant}
              onChange={(e) => setConfig({ ...config, showInstant: e.target.checked })}
              style={{ accentColor: "var(--accent)", width: 16, height: 16 }}
            />
            Show Instant Feedback
          </label>
        </div>

        <div style={{ marginBottom: 20, padding: "12px 16px", background: "var(--surface2)", borderRadius: 8, fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-muted)" }}>
          📚 {questions.length} questions in bank
          {config.timerMode !== "none" && (
            <> · ⏱ {config.timerMode === "total"
              ? `${config.timePerQuestion} min total`
              : `${config.timePerQuestion} min/question`}</>
          )}
          {config.randomize && <> · 🔀 randomized</>}
        </div>

        <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 16 }} onClick={handleStartQuiz}>
          Start Quiz 🚀
        </button>
      </div>
    </div>
  );

  const activeTab = TABS[tab].split(" ")[1];

  return (
    <div className="app">
      <header className="header">
        <div className="logo">⚡ QuizMaster</div>
        <nav className="nav-tabs">
          {TABS.map((t, i) => (
            <button
              key={t}
              className={`nav-tab ${tab === i ? "active" : ""}`}
              onClick={() => { setTab(i); setQuizState("home"); setLastResult(null); }}
            >
              {t}
            </button>
          ))}
        </nav>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-muted)" }}>
          {questions.length} questions
        </div>
      </header>

      <main className="main">
        {tab === 0 && (
          quizState === "home" ? renderHome()
          : quizState === "playing" ? (
            <QuizAttempt
              questions={questions}
              onComplete={handleComplete}
              config={config}
            />
          ) : (
            <Results
              result={lastResult}
              onRetake={handleRetake}
              onHome={handleHome}
            />
          )
        )}

        {tab === 1 && (
          <QuizCreator
            questions={questions}
            setQuestions={setQuestions}
            showToast={showToast}
          />
        )}

        {tab === 2 && (
          <Leaderboard
            results={leaderboard}
            onClear={() => { setLeaderboard([]); showToast("Leaderboard cleared"); }}
          />
        )}
      </main>

      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === "success" ? "✅" : "❌"} {toast.msg}
        </div>
      )}
    </div>
  );
}

export default App;
