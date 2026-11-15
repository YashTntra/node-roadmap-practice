const tasks = [
    { id: 1, title: "Fix login", status: "open", assignee:"Jasmin" },
    { id: 2, title: "Add tests", status: "done", assignee:"Amin" },
    { id: 3, title: "Update API", status: "open", assignee:"Harsh" },
    { id: 4, title: "Update Issues", status: "resloved", assignee:"Mitesh"}
];

function getTasksByStatus(tasks, status) {

    if (!status) {
        return tasks;
    }

    return tasks.filter((task) => {
        return task.status === status;
    });
}

console.log(getTasksByStatus(tasks, "open"));
console.log(getTasksByStatus(tasks, "done"));
console.log(getTasksByStatus(tasks, ""));

function getTasksWithAssignee(tasks, status, assignee) {

    return tasks.filter((task) => {

        const statusMatch =
            !status || task.status === status;

        const assigneeMatch =
            !assignee || task.assignee === assignee;

        return statusMatch && assigneeMatch;
    });
}


console.log(getTasksWithAssignee(tasks, "open"));
console.log(getTasksWithAssignee(tasks, "", "Jasmin"));
console.log(getTasksWithAssignee(tasks, "done", "Amin"));
console.log(getTasksWithAssignee(tasks));