console.log("1. Start");

Promise.resolve().then(() => {
    console.log("2. Promise");
});

queueMicrotask(() => {
    console.log("3. Queue Microtask");
});

async function getData() {
    console.log("4. Async Function Start");

    await Promise.resolve();

    console.log("5. Async Function End");
}

getData();

console.log("6. End");


