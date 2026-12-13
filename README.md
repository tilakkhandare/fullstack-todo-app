# Full-Stack To-Do App (React + Express)

Implements all 5 task steps:
1. **CORS Middleware in Express**: Configured via `cors` in `backend/server.js` for `http://localhost:5173` and `http://localhost:3000`.
2. **React CRUD Components**: `TodoList`, `TodoForm`, and `TodoItem` supporting listing, adding, editing/toggling completion, and deleting tasks.
3. **API Client (`axios`)**: `frontend/src/services/todoApi.js` calls `GET`, `POST`, `PUT`, and `DELETE` endpoints on `http://localhost:5000/api/todos`.
4. **UI State Synchronization**: `frontend/src/App.jsx` updates list state, remaining task count, filter tabs, and loading/error banners immediately after API responses.
5. **Local Deployment**: Run both servers locally using the commands below.

## Run Locally

### Terminal 1 — Backend (Express API on `http://localhost:5000`)
```bash
cd backend
npm install
npm run dev
```

### Terminal 2 — Frontend (React + Vite on `http://localhost:5173`)
```bash
cd frontend
npm install
npm run dev
```
