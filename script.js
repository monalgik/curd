
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const clearCompleted = document.getElementById("clear-completed");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Save tasks in Local Storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Display tasks
function renderTodos() {
    todoList.innerHTML = "";

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === "active") {
            return !todo.completed;
        }

        if (currentFilter === "completed") {
            return todo.completed;
        }

        return true;
    });

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = todo.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.className = "toggle";

        const span = document.createElement("span");
        span.textContent = todo.text;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        li.append(checkbox, span, editButton, deleteButton);
        todoList.appendChild(li);
    });

    const remaining = todos.filter(todo => !todo.completed).length;
    taskCount.textContent = `${remaining} tasks left`;
}

// Create task
todoForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") return;

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);

    saveTodos();
    renderTodos();

    todoInput.value = "";
});

// Event delegation: Edit, Delete and Complete
todoList.addEventListener("click", function(e) {
    const li = e.target.closest(".todo-item");

    if (!li) return;

    const id = Number(li.dataset.id);
    const todo = todos.find(item => item.id === id);

    if (!todo) return;

    // Delete task
    if (e.target.classList.contains("delete-btn")) {
        todos = todos.filter(item => item.id !== id);
    }

    // Edit task
    else if (e.target.classList.contains("edit-btn")) {
        const updatedText = prompt("Edit your task:", todo.text);

        if (updatedText !== null && updatedText.trim() !== "") {
            todo.text = updatedText.trim();
        }
    }

    // Save and display
    saveTodos();
    renderTodos();
});

// Complete task using checkbox
todoList.addEventListener("change", function(e) {
    if (e.target.classList.contains("toggle")) {
        const li = e.target.closest(".todo-item");
        const id = Number(li.dataset.id);

        const todo = todos.find(item => item.id === id);

        if (todo) {
            todo.completed = e.target.checked;
        }

        saveTodos();
        renderTodos();
    }
});

// Filter tasks
document.querySelector(".filters").addEventListener("click", function(e) {
    if (!e.target.classList.contains("filter")) return;

    currentFilter = e.target.dataset.filter;

    document.querySelectorAll(".filter").forEach(button => {
        button.classList.remove("active");
    });

    e.target.classList.add("active");

    renderTodos();
});

// Clear completed tasks
clearCompleted.addEventListener("click", function() {
    todos = todos.filter(todo => !todo.completed);

    saveTodos();
    renderTodos();
});

// Initial display
renderTodos();
