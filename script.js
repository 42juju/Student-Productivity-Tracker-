let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(task)

    input.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function(){
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const span = document.createElement("span");
        span.textContent = task.name;

        if (task.completed){
            span.classList.add("completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function(){
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    updateProgress();
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateProgress(){
    const completed = tasks.filter(task => task.completed).length;

    const percentage = tasks.length === 0
        ? 0 
        : Math.round((completed / tasks.length) * 100);
    
        document.getElementById("progress").textContent =
            percentage + "% completed";
}
function showMessage(){
    if (tasks.length > 0 && 
        tasks.every(task => task.completed)) {
            alert("Great job! You completed your study goals!");
        } else {
            alert("Keep going! You still have tasks to complete.");
        }
    
}
displayTasks();

