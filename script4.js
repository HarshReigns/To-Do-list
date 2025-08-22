// Select elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add new task
function addTask() {
  if (taskInput.value === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = taskInput.value;

  // Mark task complete
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete button
  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = () => li.remove();

  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = ""; // clear input
}
