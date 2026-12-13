const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Step 1: Add cors middleware to Express server
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// In-memory store seeded with sample tasks
let todos = [
  {
    id: 1,
    title: 'Configure CORS middleware in Express',
    completed: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Build React CRUD components and API client',
    completed: false,
    createdAt: new Date().toISOString()
  }
];
let nextId = 3;

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'To-Do API is running' });
});

// GET all todos
app.get('/api/todos', (req, res) => {
  res.status(200).json(todos);
});

// POST create a todo
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos.unshift(newTodo);
  res.status(201).json(newTodo);
});

// PUT / PATCH update a todo (title and/or completed)
app.put('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todoIndex = todos.findIndex((t) => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const current = todos[todoIndex];
  const updatedTitle =
    req.body.title !== undefined ? String(req.body.title).trim() : current.title;

  if (!updatedTitle) {
    return res.status(400).json({ error: 'Title cannot be empty' });
  }

  const updatedCompleted =
    req.body.completed !== undefined ? Boolean(req.body.completed) : current.completed;

  const updatedTodo = {
    ...current,
    title: updatedTitle,
    completed: updatedCompleted
  };

  todos[todoIndex] = updatedTodo;
  res.status(200).json(updatedTodo);
});

// DELETE a todo
app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const exists = todos.some((t) => t.id === id);

  if (!exists) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todos = todos.filter((t) => t.id !== id);
  res.status(200).json({ message: 'Todo deleted', id });
});

app.listen(PORT, () => {
  console.log(`Express To-Do API listening on http://localhost:${PORT}`);
});
