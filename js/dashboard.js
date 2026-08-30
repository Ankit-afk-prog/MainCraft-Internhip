// Task Manager Dashboard — mini CRUD system persisted in LocalStorage (Task 4).
document.addEventListener("DOMContentLoaded", function () {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const searchBox = document.getElementById("searchBox");
  const filterSelect = document.getElementById("filterSelect");
  const taskList = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");
  const statTotal = document.getElementById("statTotal");
  const statPending = document.getElementById("statPending");
  const statCompleted = document.getElementById("statCompleted");

  if (!taskList) return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function addTask() {
    const value = taskInput.value.trim();
    if (!value) {
      alert("Task cannot be empty!");
      return;
    }
    tasks.push({ id: Date.now(), name: value, completed: false });
    taskInput.value = "";
    taskInput.focus();
    save();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    save();
    render();
  }

  function toggleComplete(id) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    save();
    render();
  }

  function startEdit(id) {
    render(id);
    const input = taskList.querySelector(`[data-edit-input="${id}"]`);
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }

  function commitEdit(id, newValue) {
    const value = newValue.trim();
    if (!value) {
      alert("Task cannot be empty!");
      render();
      return;
    }
    tasks = tasks.map((t) => (t.id === id ? { ...t, name: value } : t));
    save();
    render();
  }

  function updateStats() {
    statTotal.textContent = tasks.length;
    statPending.textContent = tasks.filter((t) => !t.completed).length;
    statCompleted.textContent = tasks.filter((t) => t.completed).length;
  }

  function render(editingId) {
    updateStats();

    const query = searchBox.value.trim().toLowerCase();
    const filter = filterSelect.value;

    let visible = tasks.filter((t) => t.name.toLowerCase().includes(query));
    if (filter === "pending") visible = visible.filter((t) => !t.completed);
    if (filter === "completed") visible = visible.filter((t) => t.completed);

    emptyState.style.display = visible.length === 0 ? "block" : "none";

    taskList.innerHTML = visible
      .map((t) => {
        const isEditing = t.id === editingId;
        const nameHtml = isEditing
          ? `<input type="text" data-edit-input="${t.id}" value="${escapeHtml(t.name)}">`
          : `<span>${escapeHtml(t.name)}</span>`;

        return `
        <li class="task-item ${t.completed ? "completed" : ""}" data-id="${t.id}">
          <button class="task-checkbox" data-action="toggle" title="Mark as ${t.completed ? "pending" : "completed"}">
            ${t.completed ? "✓" : ""}
          </button>
          <span class="task-name">${nameHtml}</span>
          <span class="task-actions">
            ${
              isEditing
                ? `<button class="icon-btn" data-action="save" title="Save">💾</button>`
                : `<button class="icon-btn" data-action="edit" title="Edit">✎</button>`
            }
            <button class="icon-btn danger" data-action="delete" title="Delete">🗑</button>
          </span>
        </li>`;
      })
      .join("");
  }

  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") addTask();
  });

  searchBox.addEventListener("input", () => render());
  filterSelect.addEventListener("change", () => render());

  taskList.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const li = e.target.closest(".task-item");
    const id = Number(li.dataset.id);
    const action = btn.dataset.action;

    if (action === "toggle") toggleComplete(id);
    if (action === "delete") deleteTask(id);
    if (action === "edit") startEdit(id);
    if (action === "save") {
      const input = taskList.querySelector(`[data-edit-input="${id}"]`);
      commitEdit(id, input.value);
    }
  });

  taskList.addEventListener("keyup", function (e) {
    if (e.key !== "Enter") return;
    const input = e.target.closest("[data-edit-input]");
    if (!input) return;
    const id = Number(input.dataset.editInput);
    commitEdit(id, input.value);
  });

  render();
});
