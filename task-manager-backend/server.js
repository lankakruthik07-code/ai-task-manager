const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const app = express();
const PORT = process.env.PORT || 5000;
const aiRoutes = require('./routes/aiRoutes');
// Middleware
app.use(cors());
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/ai', aiRoutes);

// In-Memory Data Store
let tasks = [
  { id: 1, title: "Learn full-stack basics", description: "Build a task manager application", status: "pending", userId: 1 },
  { id: 2, title: "Set up React frontend", description: "Use Vite and Tailwind CSS", status: "pending", userId: 1 }
];

// 1. GET ALL TASKS
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// 2. CREATE A TASK (For your form)
app.post('/tasks', (req, res) => {
  const { title, description } = req.body;
  
  const newTask = {
    id: Date.now(), // Creates a unique ID number
    title: title,
    description: description,
    status: 'pending'
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 3. UPDATE/TOGGLE TASK STATUS
app.put('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  // Update the task data with what the frontend sent us
  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };
  res.json(tasks[taskIndex]);
});

// 4. DELETE A TASK
app.delete('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== taskId);
  res.json({ message: "Task successfully deleted" });
});

// Base Check Route
app.get('/', (req, res) => {
  res.send('Task Manager API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});