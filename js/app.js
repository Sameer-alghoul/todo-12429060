// ======================================================
// File: js/app.js
// Student Name: Sameer
// Student ID: 12429060
// Description:
// This file handles loading, adding, and deleting tasks
// using Fetch API and dynamic DOM manipulation.
// ======================================================


// ---------------- CONFIGURATION ----------------
// These values are provided by the assignment and
// must not be modified except the STUDENT_ID.

const STUDENT_ID = "12429060";
const API_KEY = "nYs43u5f1oGK9";
const API_BASE = "https://portal.almasar101.com/assignment/api";


// ---------------- DOM ELEMENTS ----------------
// Main elements used to interact with the UI.

const form = document.getElementById("task-form");     // Task form
const input = document.getElementById("task-input");  // Text input
const statusDiv = document.getElementById("status");  // Status message area
const list = document.getElementById("task-list");    // Task list container


// ---------------- STATUS HANDLER ----------------
// Displays messages to the user.
// If isError = true, the message is shown in red.

function setStatus(message, isError = false) {
  statusDiv.textContent = message;
  statusDiv.style.color = isError ? "#d9363e" : "#555";
}


// ---------------- LOAD TASKS ----------------
// Fetches all tasks from the server when the page loads
// and renders them inside the task list.

async function loadTasks() {
  setStatus("Loading tasks...");

  try {
    const response = await fetch(
      `${API_BASE}/get.php?stdid=${STUDENT_ID}&key=${API_KEY}`
    );

    const data = await response.json();
    list.innerHTML = "";

    if (data.success && Array.isArray(data.tasks)) {
      data.tasks.forEach(task => createTaskItem(task));
      setStatus("");
    } else {
      setStatus("No tasks found.");
    }

  } catch (error) {
    setStatus("Failed to load tasks.", true);
  }
}

// Load tasks automatically when the page opens

document.addEventListener("DOMContentLoaded", loadTasks);


// ---------------- ADD NEW TASK ----------------
// Handles form submission to add a new task.
// Sends task title to the server using POST request.

form.addEventListener("submit", async event => {
  event.preventDefault();

  const title = input.value.trim();

  // Validate input

  if (!title) {
    setStatus("Task cannot be empty!", true);
    return;
  }

  setStatus("Adding task...");

  try {
    const response = await fetch(
      `${API_BASE}/add.php?stdid=${STUDENT_ID}&key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      }
    );

    const data = await response.json();

    if (data.success && data.task) {
      createTaskItem(data.task);
      input.value = "";
      setStatus("Task added successfully.");
    } else {
      setStatus("Could not add task!", true);
    }

  } catch (error) {
    setStatus("Network error while adding task.", true);
  }
});


// ---------------- CREATE TASK ITEM ----------------
// Creates a single <li> element for a task
// and attaches a delete button to it.

function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = "task-item";

  // Task title

  const span = document.createElement("span");
  span.textContent = task.title;

  // Delete button

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.backgroundColor = "#e63946"; 
  deleteBtn.style.color = "white";
  deleteBtn.style.border = "none";
  deleteBtn.style.padding = "6px 12px";
  deleteBtn.style.cursor = "pointer";

  // Delete task from server and UI
  deleteBtn.addEventListener("click", async () => {
    setStatus("Deleting task...");

    try {
      const response = await fetch(
        `${API_BASE}/delete.php?stdid=${STUDENT_ID}&key=${API_KEY}&id=${task.id}`
      );

      const data = await response.json();

      if (data.success) {
        li.remove();
        setStatus("Task deleted.");
      } else {
        setStatus("Failed to delete task!", true);
      }

    } catch (error) {
      setStatus("Network error while deleting task.", true);
    }
  });

  // Append elements to list
  li.appendChild(span);
  li.appendChild(deleteBtn);
  list.appendChild(li);
}
