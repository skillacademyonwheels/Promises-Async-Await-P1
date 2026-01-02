let mypromise = new Promise((resolve, reject) => {

    let condition = true; // Change this to false to test rejection
    if (condition) {
        resolve("Promise is resolved successfully!");
    }
    else {
        reject("Promise is rejected.");
    }
});


console.log("Before consuming the promise");

async function consumePromise() {
    try {
        let result = await setTimeout(()=>{console.log("Hello Anubhav")}, 1000);
    } catch (error) {
        console.log("Error: " + error);
    }
}

consumePromise();

console.log("After consuming the promise");