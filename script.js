function addTask() {
  const taskInput = document.getElementById("taskInput");
  const deadlineInput = document.getElementById("deadlineInput");
  const taskTable = document.getElementById("taskTable");
  const emptyRow = document.getElementById("emptyRow");

  const task = taskInput.value.trim();
  const deadline = deadlineInput.value;

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  if (emptyRow) {
    emptyRow.remove();
  }

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${task}</td>
    <td>${deadline || "—"}</td>
    <td class="status in-progress">---</td>
    <td>
      <button class="action-btn complete-btn" onclick="markComplete(this)">Complete</button>
      <button class="action-btn progress-btn" onclick="markInProgress(this)">In Progress</button>
      <button class="action-btn delete-btn" onclick="deleteTask(this)">Delete</button>
    </td>
  `;

  taskTable.appendChild(row);

  taskInput.value = "";
  deadlineInput.value = "";
}

function markComplete(button) {
  const row = button.closest("tr");
  const statusCell = row.querySelector(".status");
  statusCell.textContent = "Completed";

  statusCell.className = "status completed";
}

function markInProgress(button) {
  const row = button.closest("tr");
  const statusCell = row.querySelector(".status");
  statusCell.textContent = "In Progress";
  statusCell.className = "status in-progress";
}

function deleteTask(button) {
  const row = button.closest("tr");
  row.remove();

  const taskTable = document.getElementById("taskTable");
  if (taskTable.rows.length === 0) {
    taskTable.innerHTML = `
      <tr id="emptyRow">
        <td colspan="4">No tasks yet</td>
      </tr>
    `;
  }
}

function clearCompleted() {
  const rows = document.querySelectorAll("#taskTable tr");
  rows.forEach(row => {
    const statusCell = row.querySelector(".status");
    if (statusCell && statusCell.classList.contains("completed")) {
      row.remove();
    }
  });

  const taskTable = document.getElementById("taskTable");
  if (taskTable.rows.length === 0) {
    taskTable.innerHTML = `
      <tr id="emptyRow">
        <td colspan="4">No tasks yet</td>
      </tr>
    `; 
  }
}
