// JavaScript Practice Questions

// Fetch API

// 1.Write a fetch request that gets data from `https://jsonplaceholder.typicode.com/users` and logs the data.

// fetch('https://jsonplaceholder.typicode.com/users')
// .then((response)=>response.json()).then((data)=>console.log(data))
// .catch((error)=>console.log(error));


// 2.Fetch data from an API and convert the response using `res.json()`.

// fetch('https://jsonplaceholder.typicode.com/users')
// .then((res)=>res.json()).then((data)=>console.log(data))
// .catch((error)=>console.log(error));


// 3.Write a fetch request that logs the response object before converting it to JSON.

// fetch('https://jsonplaceholder.typicode.com/users')
// .then((response)=>console.log(response))
// .catch((error)=>console.log(error));

// 4.Fetch data and log `"Data loaded"` after the JSON is received.

// fetch('https://jsonplaceholder.typicode.com/users')
//     .then((response) => response.json()).then(() => console.log("Data loaded"))
//     .catch((error) => console.log(error));

// 5.Fetch users and print the total number of users returned.

// fetch('https://jsonplaceholder.typicode.com/users')
//     .then((response) => response.json()).then((data) => console.log("Total number of users: " + data.length))
//     .catch((error) => console.log(error));

// 6.Write a fetch request that handles errors using `.catch()`.

// fetch('https://jsonplaceholder.typicode.com/u')
//     .then((response) => response.json()).then((data) => console.log(data))
//     .catch((error) => console.log(error));




// Promises (.then / .catch)

// 7.Create a Promise that resolves with `"Hello"` and print it using `.then()`.

// const promise = new Promise((resolve) => resolve("Hello"));
// promise.then((data) => console.log(data));

// 8.Create a Promise that rejects with `"Something went wrong"` and handle it using `.catch()`.

// const promise = new Promise((resolve, reject) => {
//     let success = false;
//     if (success) resolve("Hello");
//     else reject("Something went wrong");
// });
// promise
//     .then((data) => console.log(data))
//     .catch((error) => console.log(error));


// 9.Write a Promise chain with two `.then()` blocks.

// const promise = new Promise((resolve) => resolve("Hello "));
// promise.then((data) => data + "world").then((result)=>console.log(result));


// 10.Create a Promise that resolves after 2 seconds using `setTimeout`.

// const promise = new Promise((resolve) =>{
//     setTimeout(() => {
//         resolve("Hello")
//     }, 2000);
// });
// promise.then((data)=>console.log(data));


// 11.Write a Promise chain that prints `"Step 1"` then `"Step 2"`.

// const promise = new Promise((resolve) => resolve());

// promise
//     .then(() => console.log("Step 1"))
//     .then(() => console.log("Step 2"));


// Async / Await

// 12.Convert the following code into `async/await`: `fetch(url).then(res => res.json()).then(data => console.log(data))`

// const data = async () => {
//     let response = await fetch('https://jsonplaceholder.typicode.com/users');
//     let data = await response.json();
//     console.log(data);
// }
// data();


// 13.Write an async function that fetches data and logs it.

// const data = async () => {
//     let response = await fetch('https://jsonplaceholder.typicode.com/users');
//     let data = await response.json();
//     console.log(data);
// }
// data();

// 14.Write an async function that fetches data and stores it in a variable.

// const data = async () => {
//     let response = await fetch('https://jsonplaceholder.typicode.com/users');
//     let data = await response.json();
//     console.log(data);
// }
// data();

// 15.Write an async function that waits for a Promise that resolves after 1 second.

// const promise = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("Hello")
//     }, 1000);
// });
// const data = async () => {
//     let p = await promise;
//     console.log(p);
// }
// data();


// 16.Write an async function that fetches data and prints `"Finished fetching"` after the data is received.

// const data = async () => {
//     let response = await fetch('https://jsonplaceholder.typicode.com/users');
//     await response.json();
//     console.log("Finished fetching");
// }
// data();


// Error Handling

// 17.Write a `try/catch` block that handles an error from `JSON.parse()`.

// try {
//     let data = JSON.parse('{"name": Dishant}');
//     console.log(data);
// } catch (error) {
//     console.log("Error:", error.message);
// }


// 18.Create a function that throws an error `"Invalid input"`.
// function error() {
//     throw new Error("Invalid input");
// }
// error(); 


// 19.Write a `try/catch` example that prints `"Error occurred"` in the catch block.

// try {
//     let data = JSON.parse('');
//     console.log(data);
// } catch (error) {
//     console.log("Error occurred");
// }

// 20.Write a `try/catch/finally` example where the finally block prints `"Always runs"`.

// try {
//     let num = 7;
//     console.log(num);
// } catch (error) {
//     console.log("Error occurred");
// } finally {
//     console.log("Always runs");
// }

// 21.Use `try/catch` inside an async function.

// async function data() {
//   try {
//     let response = await fetch('https://jsonplaceholder.typicode.com/users');
//     let data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log("Error:", error);
//   }
// }
// data();


// ES Modules

// 22.Create a file `utils.js` that exports a variable `name = "JavaScript"` using named export.

// import { name } from "./utils.js";
// console.log(name);

// 23.Import the `name` variable in another file and log it.

// import { name } from "./utils.js";
// console.log(name);

// 24.Create a default export function `add(a, b)` that returns the sum.

// import add from "./utils.js";
// console.log(add(5, 3));

// 25.Import the default exported `add` function in another file and use it.

// import add from "./utils.js";
// console.log(add(5, 3));