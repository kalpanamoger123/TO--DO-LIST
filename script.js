const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const priority = document.getElementById("priority");
const list = document.getElementById("todo-list");
const clearBtn = document.getElementById("clear-btn");
const themeBtn = document.getElementById("theme-btn");
const popup = document.getElementById("popup");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function showPopup(message) {
  popup.textContent = message;
  popup.classList.add("show");
  setTimeout(() => {
    popup.classList.remove("show");
  }, 2000);
}

function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = `todo-item priority-${todo.priority}`;

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.className = "todo-text";
    if (todo.completed) span.classList.add("completed");

    span.addEventListener("click", () => {
      todos[index].completed = !todos[index].completed;
      saveTodos();
      renderTodos();
    });

    const actions = document.createElement("div");
    actions.className = "actions";

    const delBtn = document.createElement("button");
    delBtn.innerHTML = "❌";
    delBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
      showPopup("Task deleted!");
    });

    actions.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(actions);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  const level = priority.value;
  if (text) {
    todos.push({ text, completed: false, priority: level });
    saveTodos();
    renderTodos();
    showPopup("Task added!");
    input.value = "";
  }
});

clearBtn.addEventListener("click", () => {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();
  showPopup("Completed tasks cleared!");
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

renderTodos();
