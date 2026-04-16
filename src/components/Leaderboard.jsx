const MEDALS = ["🥇", "🥈", "🥉"];

function Leaderboard({ results, onClear }) {
  const sorted = [...results].sort((a, b) => b.pct - a.pct || a.timeTaken - b.timeTaken);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m > 0 ? `${m}m ${sec}s` : `${sec}s`;
  };

  const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div>
      <div className="section-title">Leaderboard</div>
      <div className="section-sub">// top scores ranked by percentage, then time</div>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏆</div>
          <div className="empty-text">No results yet. Take a quiz to appear here!</div>
        </div>
      ) : (
        <>
          {sorted.map((r, i) => (
            <div
              key={r.id}
              className={`leaderboard-row ${i === 0 ? "top1" : i === 1 ? "top2" : i === 2 ? "top3" : ""}`}
            >
              <div className="rank">{MEDALS[i] || `#${i + 1}`}</div>
              <div style={{ flex: 1 }}>
                <div className="lb-name">{r.name}</div>
                <div className="lb-meta">
                  {r.score}/{r.total} correct · ⏱ {formatTime(r.timeTaken)} · {formatDate(r.timestamp)}
                </div>
              </div>
              <div className="lb-score">{r.pct}%</div>
            </div>
          ))}

          <div className="divider" />
          <button className="btn btn-danger btn-sm" onClick={onClear}>
            🗑 Clear Leaderboard
          </button>
        </>
      )}
    </div>
  );
}

export default Leaderboard;
