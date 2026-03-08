
const div = document.createElement("div");
const input = document.createElement("input");
const button = document.createElement("button");
const ul = document.createElement("ul");

document.getElementById("folder").addEventListener("click",function(){
   
    
    button.textContent = "Add Task";
div.id = "count";
div.appendChild(input); 
input.placeholder = "Enter a task ";
input.id = "taskInput";
button.id = "addTaskBtn";
ul.id = "myList";
    div.appendChild(button);
div.appendChild(ul);
    document.body.appendChild(div);





   


});




let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){
    const ul = document.getElementById("myList");
    ul.innerHTML = "";

    tasks.forEach((task,index)=>{
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.done ? 'done' : ''}">
                ${task.text}
            </span>
            <button onclick="markDone(${index})">Done</button>
            <button onclick="deleteTask(${index})">X</button>
        `;

        ul.appendChild(li);
    });
}




function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
   
}

 document.getElementById("addTaskBtn").addEventListener("click",()=>{
    const input = document.getElementById("taskInput");
    const value = input.value.trim();

    if(value){
        tasks.push({text:value});
        saveTasks();
        renderTasks();
        input.value="";
    }
});




document.getElementById("taskInput").addEventListener("keypress", (event) => {
    if(event.key === "Enter"){
        const input = document.getElementById("taskInput");
        const value = input.value.trim();

        if(value){
            tasks.push({text:value});
            saveTasks();
            renderTasks();
            input.value="";
        }
    }


});



function markDone(index){
    tasks[index].done = !tasks[index].done;
    saveTasks();
    renderTasks();
}





renderTasks();



