const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const count = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");
const clearCompletedButton = document.querySelector("#clear-completed");
const filterButtons = document.querySelectorAll(".filter");

let todos = JSON.parse(localStorage.getItem("todo-list") || "[]");
let activeFilter = "all";

function saveTodos() {
  localStorage.setItem("todo-list", JSON.stringify(todos));
}

function visibleTodos() {
  if (activeFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (activeFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

function render() {
  list.replaceChildren();
  const visible = visibleTodos();

  visible.forEach((todo, index) => {
    const item = document.createElement("li");
    item.className = `todo-item${todo.completed ? " completed" : ""}`;
    item.dataset.id = todo.id;
    item.style.animationDelay = `${Math.min(index * 45, 225)}ms`;

    const checkbox = document.createElement("input");
    checkbox.className = "todo-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Mark ${todo.text} as ${todo.completed ? "active" : "completed"}`);

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);
    deleteButton.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6M14 10v6"/></svg>';

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  const remaining = todos.filter((todo) => !todo.completed).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  count.classList.remove("count-changed");
  void count.offsetWidth;
  count.classList.add("count-changed");
  emptyState.hidden = visible.length !== 0;
  clearCompletedButton.hidden = !todos.some((todo) => todo.completed);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  todos.unshift({
    id: crypto.randomUUID(),
    text,
    completed: false,
  });
  input.value = "";
  saveTodos();
  render();
});

list.addEventListener("change", (event) => {
  if (!event.target.matches(".todo-checkbox")) return;
  const item = event.target.closest(".todo-item");
  const todo = todos.find((entry) => entry.id === item.dataset.id);
  if (!todo) return;
  todo.completed = event.target.checked;
  saveTodos();
  render();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-button");
  if (!button) return;
  const item = button.closest(".todo-item");
  item.classList.add("removing");
  window.setTimeout(() => {
    todos = todos.filter((todo) => todo.id !== item.dataset.id);
    saveTodos();
    render();
  }, 220);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((entry) => entry.classList.toggle("active", entry === button));
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  const completedIds = new Set(
    todos.filter((todo) => todo.completed).map((todo) => todo.id),
  );
  list.querySelectorAll(".todo-item").forEach((item) => {
    if (completedIds.has(item.dataset.id)) item.classList.add("removing");
  });
  window.setTimeout(() => {
    todos = todos.filter((todo) => !todo.completed);
    saveTodos();
    render();
  }, 220);
});

render();
