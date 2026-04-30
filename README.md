# ⚔️ Gamified Task Manager

A fun productivity app built with **React + Vite**. Complete tasks to earn XP and level up!

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- ➕ Add and manage tasks (quests)
- ✅ Complete tasks to earn **+10 XP**
- 📊 XP progress bar with shimmer animation
- 🏅 Level system (every 50 XP = level up)
- 🎉 Level-up celebration overlay
- 🗑️ Delete tasks
- 💾 Data persists in **localStorage**
- 🎨 Modern dark UI with smooth animations


## 📁 Project Structure

```
src/
├── App.jsx                  # Main app component
├── App.css                  # App-level styles
├── index.css                # Global styles & design tokens
├── main.jsx                 # Entry point
└── components/
    ├── TaskInput.jsx        # Task input form
    ├── TaskInput.css
    ├── TaskList.jsx         # Task list with complete/delete
    ├── TaskList.css
    ├── ProgressBar.jsx      # XP progress bar
    └── ProgressBar.css
```

## 🛠️ Tech Stack

- **React 19** — Functional components & hooks
- **Vite 8** — Lightning-fast dev server & build
- **Vanilla CSS** — Custom design system, no frameworks
- **localStorage** — Client-side persistence
