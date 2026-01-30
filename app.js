const form = document.querySelector("#form");
const taskInput = document.querySelector("#taskInput");
const list = document.querySelector("#list");

const STORAGE_KEY = "todo_tasks";

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

let tasks = loadTasks();

function render() {
  list.innerHTML = tasks
    .map(
      (t) => `
        <li class="task ${t.completed ? "done" : ""}">
          <label>
            <input
              type="checkbox"
              class="toggle"
              data-id="${t.id}"
              ${t.completed ? "checked" : ""}
            />
            ${t.text}
          </label>
          <button class="delete" data-id="${t.id}">Delete</button>
        </li>
      `
    )
    .join("");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text: text, 
    completed: false,
  });

  saveTasks();   // <-- важно
  taskInput.value = "";
  render();
});

list.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".delete");
  const toggle = e.target.closest(".toggle");

  // Удаление
  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.id);
    tasks = tasks.filter((t) => t.id !== id);

    saveTasks(); // <-- важно
    render();
    return;
  }

  // Галочка completed
  if (toggle) {
    const id = Number(toggle.dataset.id);
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;

      saveTasks(); // <-- важно
      render();
    }
  }
});

render();
