const express = require("express");

const app = express();

app.use(express.json());

const tasks = [];

app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.post("/tasks", (req, res) => {
  const { title } = req.body || {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Title is required"
    });
  }

  const newTask = {
    id: tasks.length + 1,
    title: title.trim(),
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

app.get("/error", (req, res) => {
  throw new Error("Unexpected error");
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON"
    });
  }

  res.status(500).json({
    message: "Something went wrong"
  });
});

app.listen(5005, () => {
  console.log("API running on port 5005");
});