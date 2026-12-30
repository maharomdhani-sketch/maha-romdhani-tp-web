document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "maha-todo-tasks";
  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  let currentFilter = "all";

  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const errorEl = document.getElementById("todo-error");
  const listEl = document.getElementById("todo-list");
  const countEl = document.getElementById("remaining-count");
  const filterBtns = document.querySelectorAll(".filter");

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function render() {
    listEl.innerHTML = "";
    const filtered = tasks.filter((t) => {
      if (currentFilter === "active") return !t.done;
      if (currentFilter === "done") return t.done;
      return true;
    });

    filtered.forEach((task) => {
      const li = document.createElement("li");
      li.className = "todo-item" + (task.done ? " done" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", `Marquer "${task.text}" comme terminée`);
      checkbox.addEventListener("change", () => {
        task.done = checkbox.checked;
        save(); render();
      });

      const span = document.createElement("span");
      span.className = "todo-text";
      span.textContent = task.text;

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn-small";
      editBtn.textContent = "Modifier";
      editBtn.addEventListener("click", () => {
        const updated = prompt("Modifier la tâche :", task.text);
        if (updated !== null && updated.trim() !== "") {
          task.text = updated.trim();
          save(); render();
        }
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-small";
      delBtn.textContent = "Supprimer";
      delBtn.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        save(); render();
      });

      li.append(checkbox, span, editBtn, delBtn);
      listEl.appendChild(li);
    });

    const remaining = tasks.filter((t) => !t.done).length;
    countEl.textContent = `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) {
      errorEl.textContent = "Impossible d’ajouter une tâche vide.";
      return;
    }
    errorEl.textContent = "";
    tasks.push({ id: Date.now(), text, done: false });
    input.value = "";
    save(); render();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      render();
    });
  });

  render();
});
