class Task {

constructor(name, description){
this.name = name
this.description = description
}

}

const API = "http://localhost:5000/tasks"

/* Add Task */

async function addTask(){

const name = document.getElementById("name").value.trim()
const description = document.getElementById("desc").value.trim()

/* Prevent empty tasks */

if(name === "" || description === ""){
alert("Please enter task name and description")
return
}

const task = new Task(name, description)

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(task)
})

/* Clear input fields */

document.getElementById("name").value=""
document.getElementById("desc").value=""

loadTasks()

}

/* Load Tasks */

async function loadTasks(){

const res = await fetch(API)

const tasks = await res.json()

const list = document.getElementById("taskList")

list.innerHTML=""

tasks.forEach(({_id,name,description})=>{

const li = document.createElement("li")

li.innerHTML=`
<div>
<b>${name}</b><br>
<small>${description}</small>
</div>

<button class="delete-btn" onclick="deleteTask('${_id}')">Delete</button>
`

list.appendChild(li)

})

}

/* Delete Task */

async function deleteTask(id){

await fetch(API+"/"+id,{
method:"DELETE"
})

loadTasks()

}

/* Load tasks when page starts */

loadTasks()