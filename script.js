const addTaskButton = document.getElementById("add-task");
const newTaskInput = document.getElementById("new-task");
const taskList = document.getElementById("task-list");

// Listen for a click on the Add button.
addTaskButton.addEventListener("click", function () {
  const taskText = newTaskInput.value.trim();

  // If the input is empty, do nothing.
  if (!taskText) {
    return;
  }

  const listItem = document.createElement("li");
  const taskLabel = document.createElement("span");
  taskLabel.textContent = taskText;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete-button";

  deleteButton.addEventListener("click", function () {
    taskList.removeChild(listItem);
  });

  listItem.append(taskLabel, deleteButton);
  taskList.appendChild(listItem);

  // Clear the input so the user can type a new task.
  newTaskInput.value = "";
});
