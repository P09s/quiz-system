import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const LETTERS = ["A", "B", "C", "D"];

function QuizCreator({ questions, setQuestions, showToast }) {
  const [form, setForm] = useState({
    question: "",
    options: ["", "", "", ""],
    correct: 0,
    category: "General",
  });
  const [editing, setEditing] = useState(null);

  const handleOptionChange = (i, val) => {
    const opts = [...form.options];
    opts[i] = val;
    setForm({ ...form, options: opts });
  };

  const handleSave = () => {
    if (!form.question.trim()) return showToast("Question cannot be empty", "error");
    if (form.options.some((o) => !o.trim())) return showToast("Fill all 4 options", "error");

    if (editing !== null) {
      setQuestions(questions.map((q) => (q.id === editing ? { ...form, id: editing } : q)));
      setEditing(null);
      showToast("Question updated ✓", "success");
    } else {
      setQuestions([...questions, { ...form, id: uuidv4() }]);
      showToast("Question added ✓", "success");
    }
    setForm({ question: "", options: ["", "", "", ""], correct: 0, category: "General" });
  };

  const handleEdit = (q) => {
    setForm({ question: q.question, options: [...q.options], correct: q.correct, category: q.category });
    setEditing(q.id);
  };

  const handleDelete = (id) => {
    setQuestions(questions.filter((q) => q.id !== id));
    showToast("Question deleted", "error");
  };

  const handleCancel = () => {
    setEditing(null);
    setForm({ question: "", options: ["", "", "", ""], correct: 0, category: "General" });
  };

  return (
    <div>
      <div className="section-title">Question Bank</div>
      <div className="section-sub">// create and manage your quiz questions</div>

      <div className="card">
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 18 }}>
          {editing ? "✏️ Edit Question" : "➕ Add New Question"}
        </div>

        <div className="form-group">
          <label className="form-label">Question Text</label>
          <textarea
            className="form-textarea"
            value={form.question}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
            placeholder="Enter your question here..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <input
            className="form-input"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            placeholder="e.g. JavaScript, React, DSA..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Options — select the correct answer (●)</label>
          {form.options.map((opt, i) => (
            <div className="option-row" key={i} style={{ marginBottom: 10 }}>
              <div
                style={{
                  width: 32, height: 32, borderRadius: 6,
                  background: form.correct === i ? "var(--accent2)" : "var(--surface2)",
                  border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600,
                  color: form.correct === i ? "#0a0a0f" : "var(--text-muted)",
                  flexShrink: 0,
                }}
              >
                {LETTERS[i]}
              </div>
              <input
                className="form-input"
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
                placeholder={`Option ${LETTERS[i]}`}
              />
              <input
                type="radio"
                className="correct-radio"
                checked={form.correct === i}
                onChange={() => setForm({ ...form, correct: i })}
                title="Mark as correct"
              />
            </div>
          ))}
          <div className="text-muted">Click the ○ radio button to mark the correct answer</div>
        </div>

        <div className="flex gap-2 mt-3">
          <button className="btn btn-primary" onClick={handleSave}>
            {editing ? "Update Question" : "Add Question"}
          </button>
          {editing && (
            <button className="btn btn-ghost" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </div>

      <div className="divider" />
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 16 }}>
        All Questions
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-muted)", fontWeight: 400, marginLeft: 10 }}>
          {questions.length} total
        </span>
      </div>

      {questions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <div className="empty-text">No questions yet. Add one above!</div>
        </div>
      ) : (
        questions.map((q, idx) => (
          <div className="question-card" key={q.id}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                <span className="question-badge">{q.category}</span>
                <span className="text-muted">#{idx + 1}</span>
              </div>
              <div className="question-text">{q.question}</div>
              <div className="question-meta">
                ✓ Correct: <span style={{ color: "var(--correct)" }}>{q.options[q.correct]}</span>
              </div>
            </div>
            <div className="flex gap-2" style={{ flexShrink: 0 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(q)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(q.id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default QuizCreator;
