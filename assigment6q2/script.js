

// Selecting HTML elements


const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");




// Add task function


function addTask() {


    // Get input value
    const taskValue = taskInput.value.trim();


    // Prevent empty tasks
    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }


    // Create list item
    const li = document.createElement("li");


    // Create task content div
    const taskContent = document.createElement("div");
    taskContent.className = "task-content";


    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";


    // Create task text
    const span = document.createElement("span");
    span.textContent = taskValue;


    // Checkbox event
    checkbox.addEventListener("change", function() {


        if (checkbox.checked) {
            li.classList.add("completed-task");
        } else {
            li.classList.remove("completed-task");
        }


        updateCounts();
    });


    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";


    // Delete task
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCounts();
    });


    // Append elements
    taskContent.appendChild(checkbox);
    taskContent.appendChild(span);


    li.appendChild(taskContent);
    li.appendChild(deleteBtn);


    // Add task to list
    taskList.appendChild(li);


    // Clear input
    taskInput.value = "";


    // Update counters
    updateCounts();
}




// Update task counters


function updateCounts() {


    const allTasks = taskList.querySelectorAll("li");


    const completed = taskList.querySelectorAll(
        "input[type='checkbox']:checked"
    );


    totalTasks.textContent = allTasks.length;


    completedTasks.textContent = completed.length;
}




// Add button click event


addBtn.addEventListener("click", addTask);




// Enter key event


taskInput.addEventListener("keypress", function(event) {


    if (event.key === "Enter") {
        addTask();
    }


});