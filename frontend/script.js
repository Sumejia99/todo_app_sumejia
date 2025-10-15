const API_URL = "http://localhost:3000/tasks";

async function loadTasks() {
  try {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    const list = document.getElementById("taskList");
    list.innerHTML = "";
    tasks.forEach(task => {
      const li = document.createElement("li");
      li.className = task.completed ? "done" : "";
      li.textContent = task.title;
      li.onclick = () => toggleTask(task.id, !task.completed);

      const del = document.createElement("button");
      del.textContent = "❌";
      del.title = "Eliminar";
      del.onclick = (e) => { e.stopPropagation(); deleteTask(task.id); };

      li.appendChild(del);
      list.appendChild(li);
    });
  } catch (e) {
    console.error(e);
    alert("Error cargando tareas");
  }
}

async function addTask() {
  const input = document.getElementById("newTask");
  const title = input.value.trim();
  if (!title) return;
  await fetch(API_URL, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ title })
  });
  input.value = "";
  loadTasks();
}

async function toggleTask(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ completed })
  });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method:"DELETE" });
  loadTasks();
}

document.getElementById("btnAdd").addEventListener("click", addTask);
window.addEventListener("DOMContentLoaded", loadTasks);
