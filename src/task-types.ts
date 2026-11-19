
type TaskStatus = "todo" | "in_progress" | "done";

type Task = {
    id: number;
    title: string;
    status: TaskStatus;
    dueDate?: string;
};

function printTask(task: Task): void {
    console.log(`${task.title} - ${task.status}`);

    if (task.dueDate) {
        console.log(`Due Date: ${task.dueDate}`);
    }
}

function isTaskComplete(task: Task): boolean {
    return task.status === "done";
}

const task1: Task = {
    id: 1,
    title: "Create login API",
    status: "todo",
    dueDate: "2026-11-25"
};

const task2: Task = {
    id: 2,
    title: "Create dashboard API",
    status: "done"
};

const task4: Task = {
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

