const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addTask = document.getElementById("addTask");

const taskContainer = document.getElementById("taskContainer");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

const empty = document.getElementById("empty");

let tasks = [];

let currentFilter = "all";


/* ADD TASK */

addTask.addEventListener("click", function () {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {

        id: Date.now(),

        name: text,

        priority: priority.value,

        completed: false

    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks();

});


/* DISPLAY TASKS */

function displayTasks() {

    taskContainer.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "completed") {
            return task.completed;
        }

        if (currentFilter === "pending") {
            return !task.completed;
        }

        return true;

    });


    filteredTasks.forEach(function(task) {

        const div = document.createElement("div");

        div.className = "task";

        if (task.completed) {
            div.classList.add("completed");
        }


        /* Checkbox */

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "check";

        checkbox.checked = task.completed;


        checkbox.addEventListener("change", function () {

            task.completed = checkbox.checked;

            displayTasks();

        });


        /* Task information */

        const info = document.createElement("div");

        info.className = "task-info";


        const name = document.createElement("div");

        name.className = "task-name";

        name.textContent = task.name;


        const priorityText = document.createElement("div");

        priorityText.className = "priority";

        priorityText.textContent =
            "Priority: " + task.priority;


        info.appendChild(name);

        info.appendChild(priorityText);


        /* Delete button */

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete";

        deleteBtn.textContent = "Delete";


        deleteBtn.addEventListener("click", function () {

            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });

            displayTasks();

        });


        /* Add everything */

        div.appendChild(checkbox);

        div.appendChild(info);

        div.appendChild(deleteBtn);

        taskContainer.appendChild(div);

    });


    updateStats();

}


/* FILTER */

document.querySelectorAll(".filter").forEach(function(button) {

    button.addEventListener("click", function() {

        document
            .querySelectorAll(".filter")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});


/* STATISTICS */

function updateStats() {

    const completedTasks =
        tasks.filter(task => task.completed).length;

    const pendingTasks =
        tasks.filter(task => !task.completed).length;


    total.textContent = tasks.length;

    completed.textContent = completedTasks;

    pending.textContent = pendingTasks;


    if (tasks.length === 0) {

        empty.style.display = "block";

    } else {

        empty.style.display = "none";

    }

}