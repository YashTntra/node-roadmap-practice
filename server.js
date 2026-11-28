
const express = require("express");

const app = express();

app.use(express.json());

const tasks = [];


app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});


app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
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

app.listen(5005, () => {
  console.log("API running on port 5005");
});


// hello om uncle how are you doing i hope youre doing good