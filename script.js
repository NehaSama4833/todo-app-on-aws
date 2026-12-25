const taskList = document.getElementById("taskList");

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  const remove = document.createElement("button");
  li.textContent = taskText; // as text, so typed HTML can't run
  remove.textContent = "X";
  remove.onclick = () => li.remove();
  li.appendChild(remove);

  taskList.appendChild(li);
  input.value = "";
}
