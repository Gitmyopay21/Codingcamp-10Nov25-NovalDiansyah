const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("todo-date");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const filterSelect = document.getElementById("filterSelect");
const taskList = document.getElementById("taskList");

let tasks = [];

addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const dueDate = dateInput.value;

    if (text === "") return;

    const task = {
        id: Date.now(),
        text,
        dueDate,
        completed: false,
    };

    tasks.push(task);
    taskInput.value = "";
    dateInput.value = "";
    renderTasks();
});

clearBtn.addEventListener("click", () => {
    tasks = [];
    renderTasks();
});

filterSelect.addEventListener("change", () => {
    renderTasks();
});

function renderTasks() {
    taskList.innerHTML = "";
    const filter = filterSelect.value;

    const filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const dateSpan = document.createElement("small");
        const toggleBtn = document.createElement("button");

        span.textContent = task.text;
        if (task.completed) span.classList.add("completed");

        dateSpan.textContent = task.dueDate ? `Due: ${task.dueDate}` : "";
        dateSpan.style.marginLeft = "10px";
        dateSpan.style.fontSize = "12px";
        dateSpan.style.color = "#555";

        toggleBtn.textContent = task.completed ? "Undo" : "Done";
        toggleBtn.addEventListener("click", () => {
            task.completed = !task.completed;
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(dateSpan);
        li.appendChild(toggleBtn);
        taskList.appendChild(li);
    });
}
