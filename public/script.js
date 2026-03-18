class Task {

constructor(name, description){

this.name = name
this.description = description

}

}

const API = "http://localhost:5000/tasks"

async function addTask(){

const name = document.getElementById("name").value
const description = document.getElementById("desc").value

const task = new Task(name, description)

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(task)
})

loadTasks()

}

async function loadTasks(){

const res = await fetch(API)

const tasks = await res.json()

const list = document.getElementById("taskList")

list.innerHTML=""

tasks.forEach(({_id,name,description})=>{

const li = document.createElement("li")

li.innerHTML=`
<b>${name}</b> - ${description}
<button onclick="deleteTask('${_id}')">Delete</button>
`

list.appendChild(li)

})

}

async function deleteTask(id){

await fetch(API+"/"+id,{
method:"DELETE"
})

loadTasks()

}

loadTasks()