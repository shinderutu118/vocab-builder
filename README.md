# VocabFlow — Smart Spaced-Repetition Vocab Builder

A full-stack MERN application that helps users build vocabulary through intelligent spaced-repetition review scheduling.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18 + Vite + React Router v6 |
| Backend   | Node.js + Express.js              |
| Database  | MongoDB + Mongoose                |
| HTTP      | Axios                             |
| Styling   | Custom CSS (no framework)         |

---

## Project Structure

```
vocab-builder/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                  # MongoDB connection
│   │   ├── controllers/
│   │   │   └── wordController.js      # Route handler logic
│   │   ├── middleware/
│   │   │   ├── asyncHandler.js        # Async error wrapper
│   │   │   └── errorHandler.js        # Global error middleware
│   │   ├── models/
│   │   │   └── Word.js                # Mongoose schema
│   │   ├── routes/
│   │   │   └── wordRoutes.js          # Express router
│   │   ├── services/
│   │   │   ├── dictionaryService.js   # External API abstraction
│   │   │   └── spacedRepetitionService.js  # SRS engine
│   │   ├── app.js                     # Express app setup
│   │   └── index.js                   # Server entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AddWord.jsx
    │   │   ├── DevModeBar.jsx
    │   │   ├── Navbar.jsx
    │   │   └── WordItem.jsx
    │   ├── hooks/
    │   │   ├── useReview.js
    │   │   └── useWords.js
    │   ├── pages/
    │   │   ├── LibraryPage.jsx
    │   │   └── ReviewPage.jsx
    │   ├── services/
    │   │   └── api.js                 # Axios API calls
    │   ├── store/
    │   │   └── DevModeContext.jsx     # Dev mode global state
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## Setup & Running Locally

### Prerequisites

- Node.js v18 or higher
- MongoDB running locally on port 27017 (or a MongoDB Atlas URI)

---

### 1. Start the Backend

```bash
cd backend

# Install dependencies
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env if needed (default MongoDB URI: mongodb://localhost:27017/vocab-builder)

# Run in development mode (with auto-restart)
npm run dev

# OR run in production mode
npm start
```

The backend starts at **http://localhost:5000**

---

### 2. Start the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the Vite dev server
npm run dev
```

The frontend starts at **http://localhost:5173**

The Vite dev server proxies all `/api` requests to `http://localhost:5000`, so no CORS issues during development.

---

## API Endpoints

| Method | Endpoint                   | Description                        |
|--------|----------------------------|------------------------------------|
| GET    | /api/words                 | Get all saved words                |
| POST   | /api/words                 | Add a new word (auto-fetches def.) |
| DELETE | /api/words/:id             | Delete a word                      |
| GET    | /api/words/review/due      | Get all words due for review       |
| POST   | /api/words/review/:id      | Submit review result               |
| GET    | /api/words/stats           | Get review statistics              |
| GET    | /api/health                | Health check                       |

---

## Architectural Decisions

### Separation of Concerns

External dictionary API calls are isolated in `src/services/dictionaryService.js`. The Express route controller (`wordController.js`) calls this service without knowing the implementation details of the HTTP request. Similarly, spaced repetition logic lives entirely in `spacedRepetitionService.js` — pure functions with no database access.

### Dev Test Mode Implementation

**Approach chosen:** Minute-based interval mapping.

When Dev Mode is toggled ON via the floating toggle button in the UI:
- "Got it right" schedules the next review in **3 minutes** (instead of 3 days)
- "Needs work" schedules the next review in **1 minute** (instead of 1 day)

The `devMode` boolean is passed from the React frontend to the `POST /api/words/review/:id` endpoint via the request body. The backend's `spacedRepetitionService.calculateNextReview(isCorrect, devMode)` function switches between minute and day calculations based on this flag.

**Why this approach?**
- Clean and self-contained — no separate endpoints or database flags needed
- Allows testing the complete 5-minute lifecycle: add a word → review it → mark "Got it right" → wait 3 minutes → review again
- The interval semantics remain identical (1 and 3 units), just scaled to minutes

### State Management

React state is co-located in custom hooks (`useWords`, `useReview`). Only global state (Dev Mode toggle) uses React Context, keeping it lightweight. No Redux or Zustand was needed given the scope.

### Data Modeling

The `Word` schema carries all spaced-repetition fields (`nextReviewAt`, `intervalDays`, `correctCount`, `incorrectCount`, `totalReviews`). A compound index on `{ userId, nextReviewAt }` makes due-review queries efficient. A unique compound index on `{ userId, word }` prevents duplicate entries.

### Error Handling

- Backend uses a central `asyncHandler` middleware to catch async errors without try/catch in every route
- A global `errorHandler` middleware formats all errors consistently
- The frontend uses `react-hot-toast` for user-facing success/error feedback
- Dictionary API 404s return a clear "word not found" message to guide the user
# vocab-builder
