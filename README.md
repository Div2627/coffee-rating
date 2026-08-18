# ☕ Coffee Rating Application

> An interactive full-stack voting application where users can rate coffee blends and see live leaderboard updates.

🌐 **Live Demo:** https://coffee-rating-9ms0.onrender.com/

## ✨ Features

- ☕ Coffee blend grid
- 👍 Vote for coffee blends
- ⚡ Live vote updates without page refresh
- 🏆 Dynamic top-rated leaderboard
- 💾 Persistent vote counters using JSON storage
- 🔌 Express REST API
- 🌙 Responsive dark theme

## 🛠️ Tech Stack

- Node.js
- Express.js
- HTML5
- CSS3
- JavaScript
- JSON

## 🔄 How It Works

```text
Coffee Cards
     ↓
User clicks Vote
     ↓
POST /coffees/:id/vote
     ↓
Express Server
     ↓
Increment Vote Counter
     ↓
Save to coffees.json
     ↓
Return Updated Data
     ↓
Update UI Without Refresh
```

## 🔌 API Endpoints

### Get All Coffees

```http
GET /coffees
```

Returns all coffee blends and their current vote counts.

### Vote for a Coffee

```http
POST /coffees/:id/vote
```

Increments the selected coffee's vote counter and returns the updated coffee data.

## 💻 Run Locally

```bash
npm install
node server.js
```

Open:

```text
http://localhost:3000
```

## 📁 Project Structure

```text
coffee-rating/
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── coffees.json
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## 🎯 Learning Goals

This project demonstrates:

- Stateful voting mechanisms
- Backend API development
- Database-style count persistence
- Asynchronous JavaScript
- Fetch API
- Dynamic DOM updates
- Leaderboard sorting
- Responsive web design
- Git and GitHub
- Web deployment
