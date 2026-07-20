# l4-w4-d3-assignment

# Study Topic Tracker (This time using SQLite as the database)

A small full-stack app for keeping a list of study topics. It has two parts:

- ackend — a Flask API that stores topics in a `topics.json` file. It can return the current list of topics and add a new one.
- Frontend — a React (Vite) app that fetches the topics from the API, displays them in a list, and provides a form to add new topics.

## How it works

The React app calls the Flask API at `http://127.0.0.1:5000/api/topics`:

- `GET /api/topics` — returns the list of topics.
- `POST /api/topics` — adds a new topic (rejects empty topics with a 400 error).

New topics are saved to `backend/topics.json`, so they persist between restarts.

## Running the project

You need **two terminals** — one for the backend and one for the frontend.

### 1. Backend (Flask API)

```bash
cd backend
source venv/bin/activate        # on Windows: venv\Scripts\activate
python app.py
```

The API runs at `http://127.0.0.1:5000`.

> If the virtual environment is missing or empty, create it and install the dependencies first:
>
> ```bash
> cd backend
> python3 -m venv venv
> source venv/bin/activate
> pip install flask flask-cors
> python app.py
> ```

### 2. Frontend (React + Vite)

```bash
cd frontend/vite-project
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in your browser.

Keep the backend running while you use the frontend so the app can load and add topics.
