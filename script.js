let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask(){
    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === ""){
        alert("please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };
    tasks.push(task);

    input.value = "";
    saveTasks();
    displayTasks();
}


