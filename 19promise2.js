let x=2;
let y=3;
let result=x+y;
/*
async function fetchData(){
    let fetchdata=await fetch("https://jsonplaceholder.typicode.com/posts");
    console.log(await fetchdata.json());
}
fetchData();
console.log(result); */ // result will be printed before the data from fetchData() because of the asynchronous nature of JavaScript.   async functions allow the program to continue executing while waiting for the fetch operation to complete, so the console.log(result) will execute immediately after calling fetchData(), without waiting for the fetch to finish.



fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(data=>data.json())
    .then(jsondata=>console.log(jsondata))
    .catch(err=>console.log(err))
    