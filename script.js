const todos = [
    {
    id: 1,
    task: "touch grass",
    completed: false
    },
    {
    id: 2,
    task: "miss her",
    completed: true
    },
    {
    id: 3,
    task: "eat",
    completed: false
    },
    {
    id: 4,
    task: "eat snacks",
    completed: true
    },
    {
    id: 5,
    task: "flirt w/ her",
    completed: true
    },
]


window.addEventListener('load', ()=>{
   const table = document.getElementsByTagName("table")[0];
   //display todos
    for (let i =0; i<todos.length; i++){
        let newtr = document.createElement("tr");
        let td1 = document.createElement("td")
        td1.innerText = todos[i].id;
        let td2 = document.createElement("td")
        td2.innerText = todos[i].task;
        let td3 = document.createElement("td")
        td3.innerText = todos[i].completed;
        newtr.appendChild(td1);
        newtr.appendChild(td2);
        newtr.appendChild(td3);
        table.appendChild(newtr)
    }
})