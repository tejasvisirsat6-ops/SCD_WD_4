const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");
const filterButtons = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "all";

// Load saved tasks
window.onload = function () {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    displayTasks();
};

// Add Task
addTask.addEventListener("click", function () {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        date: taskDate.value,
        time: taskTime.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    displayTasks();

});

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-info">
                <h3>${task.text}</h3>
                <p>Date: ${task.date || "Not Set"}</p>
                <p>Time: ${task.time || "Not Set"}</p>
            </div>

            <div class="buttons">
                <button class="complete" onclick="completeTask(${task.id})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="edit" onclick="editTask(${task.id})">
                    Edit
                </button>

                <button class="delete" onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);

    });

    count.textContent = tasks.length;

}

// Complete Task
function completeTask(id) {

    tasks.forEach(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

    });

    saveTasks();
    displayTasks();

}

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();

}

// Edit Task
function editTask(id) {

    const task = tasks.find(task => task.id === id);

    const newText = prompt("Edit Task", task.text);

    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
    }

    saveTasks();
    displayTasks();

}

// Save to Local Storage
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Filter Buttons
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        document.querySelector(".active").classList.remove("active");

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        displayTasks();

    });

});