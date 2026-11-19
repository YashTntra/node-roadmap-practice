"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function printTask(task) {
    console.log(`${task.title} - ${task.status}`);
    if (task.dueDate) {
        console.log(`Due Date: ${task.dueDate}`);
    }
}
function isTaskComplete(task) {
    return task.status === "done";
}
const task1 = {
    id: 1,
    title: "Create login API",
    status: "todo",
    dueDate: "2026-11-25"
};
const task2 = {
    id: 2,
    title: "Create dashboard API",
    status: "done"
};
const task4 = {
    id: 4,
    title: "Create payment API",
    status: "done"
};
printTask(task1);
printTask(task2);
printTask(task4);
console.log("Is Task 1 complete?", isTaskComplete(task1));
console.log("Is Task 2 complete?", isTaskComplete(task2));
console.log("Is Task 4 complete?", isTaskComplete(task4));
// Remove the comment and run for the error
// const task3: Task = {
//     id: 3,
//     title: "Create payment API",
//     status: "finishedd"
// };
