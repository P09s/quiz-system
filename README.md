# ⚡ QuizMaster Pro — Online Quiz System

A full-featured quiz application built with React.js.

## 🚀 Features

- **MCQ Creator** — Add, edit, delete questions with 4 options & category tagging
- **Quiz Attempt** — Questions one-by-one with smooth navigation
- **3 Timer Modes** — No timer / Total time / Per-question countdown
- **Randomize** — Shuffle questions on every attempt
- **Instant Feedback** — See correct/wrong answer immediately after selection
- **Score & Review** — Full result breakdown with answer review
- **Leaderboard** — Persistent rankings stored in localStorage (sorted by % then time)
- **Beautiful UI** — Dark theme, animated, fully responsive

## 📦 Setup & Run

### Prerequisites
- Node.js (v16 or above)
- npm

### Steps

```bash
# 1. Go into the project folder
cd quiz-system

# 2. Install dependencies
npm install

# 3. Start the app
npm start
```

The app opens at **http://localhost:3000**

## 📁 Project Structure

```
quiz-system/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── QuizCreator.jsx   # Create/edit/delete questions
│   │   ├── QuizAttempt.jsx   # Take the quiz with timer
│   │   ├── Results.jsx       # Score + review answers
│   │   └── Leaderboard.jsx   # Top scores
│   ├── data/
│   │   └── questions.js      # Default sample questions
│   ├── App.js                # Main app + routing
│   ├── App.css               # All styles
│   └── index.js
└── package.json
```

## 🎮 How to Use

1. **Home Tab** — Enter your name, configure quiz settings, click Start
2. **Create Tab** — Build your own question bank
3. **Leaderboard Tab** — View all past scores ranked

## 💾 Data Storage
All questions and leaderboard entries are saved in **localStorage** — no backend needed!
