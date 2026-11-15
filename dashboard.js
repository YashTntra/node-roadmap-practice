
async function getDashboard(projectId) {

    const results = await Promise.allSettled([
        getProject(projectId),
        getTasks(projectId),
        getMembers(projectId)
    ]);

    const [projectResult, tasksResult, membersResult] = results;

    // Project and tasks are essential
    if (projectResult.status === "rejected") {
        throw new Error("Failed to load project details");
    }

    if (tasksResult.status === "rejected") {
        throw new Error("Failed to load project tasks");
    }

    const members = membersResult.status === "fulfilled"
        ? membersResult.value
        : [];

    const membersMessage = membersResult.status === "rejected"
        ? "Team members are temporarily unavailable. Please try again later."
        : "Team members loaded successfully.";

    return {
        success: true,
        project: projectResult.value,
        tasks: tasksResult.value,
        members,
        membersMessage
    };
}


function getProject(projectId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: projectId,
                name: "E-Commerce Project"
            });
        }, 2000);
    });
}

function getTasks(projectId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, title: "Create Login API" },
                { id: 2, title: "Build Dashboard" }
            ]);
        }, 2000);
    });
}

function getMembers(projectId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Members API unavailable"));
        }, 2000);
    });
}

async function main() {

    try {

        console.log("Loading dashboard...");

        const dashboard = await getDashboard(101);

        console.log("Dashboard Response:");

        console.log(JSON.stringify(dashboard, null, 2));

    } catch (error) {

        console.log("Dashboard Error:", error.message);

    }
}

main();