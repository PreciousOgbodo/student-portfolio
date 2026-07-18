// Get the HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
let tasks = [];
// When the button is clicked
addTaskBtn.addEventListener("click", addTask);

// Function to add a task
function addTask() {

    const taskText = taskInput.value.trim();
    console.log(tasks);
    tasks.push(taskText);

    if (taskText === "") {
        alert("Please enter a task.");
        return;
        }

    // Create a new list item
    const li = document.createElement("li");

    // Create the task text
    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    // Create the Complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.addEventListener("click", function () {
        taskSpan.style.textDecoration = "line-through";
        taskSpan.style.color = "gray";
    });

    // Create the Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Add everything into the list item
    li.appendChild(taskSpan);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // Add the task to the page
    taskList.appendChild(li);

    // Clear the input box
    taskInput.value = "";
}