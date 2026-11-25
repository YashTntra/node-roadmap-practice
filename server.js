
const express = require("express");

const app = express();

// Middleware to read JSON request body
app.use(express.json());

// In-memory task array
const tasks = [];

// GET /tasks
// Return all tasks
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// POST /tasks
// Create a new task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  // Validate title
  if (!title || !title.trim()) {
    return res.status(400).json({
      message: "Title is required"
    });
  }

  // Create new task
  const newTask = {
    id: tasks.length + 1,
    title: title.trim(),
    completed: false
  };

  // Add task to array
  tasks.push(newTask);

  // Return created task
  res.status(201).json(newTask);
});

// Start server
app.listen(5000, () => {
  console.log("API running on port 5000");
});
