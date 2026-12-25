const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

function showTask(taskText) {
  const li = document.createElement("li");
  const remove = document.createElement("button");
  li.textContent = taskText; // as text, so typed HTML can't run
  remove.textContent = "X";
  remove.onclick = () => {
    li.remove();
    saveTasks();
  };
  li.appendChild(remove);
  taskList.appendChild(li);
}

// Tasks stay in this browser, so they are still there after a reload.
function saveTasks() {
  const tasks = [...taskList.children].map((li) => li.firstChild.textContent);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  showTask(taskText);
  saveTasks();
  taskInput.value = "";
}

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

JSON.parse(localStorage.getItem("tasks") || "[]").forEach(showTask);
