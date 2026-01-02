//Promises are made to handle asynchronous operations in JavaScript.

//Creating a Promise
let mypromise = new Promise((resolve, reject) => {

    let condition = true; // Change this to false to test rejection

    if (condition) {
        resolve("Promise is resolved successfully!");
    } else {
        reject("Promise is rejected."); 
    }
    });

//Consuming a Promise
// fetch('https://jsonplaceholder.typicode.com/users').then((data) => {
//     console.log("Success: " + data.status);
//     return data.json();
// }).then((json)=>{console.log(json)}).catch((error) => {
//     console.log("Error: " + error);
// });

async function fetchData() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/users');
        console.log("Success: " + response.status);
        let data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("Error: " + error);
    }
}

fetchData();