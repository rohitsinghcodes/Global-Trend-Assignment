
const apiUrl = 'http://127.0.0.1:8000/api/tasks/'; // Django API URL
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const taskIdInput = document.getElementById('taskId');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const statusInput = document.getElementById('status');

// Fetch and display tasks
async function fetchTasks() {
    const res = await fetch(apiUrl);
    const tasks = await res.json();
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${task.title}</td>
          <td>${task.description}</td>
          <td>${task.status}</td>
          <td>
            <button class="action-btn" onclick="editTask(${task.id})">Edit</button>
            <button class="action-btn delete" onclick="deleteTask(${task.id})">Delete</button>
          </td>
        `;
        taskList.appendChild(tr);
    });
}

// Add or Update task
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const taskData = {
        title: titleInput.value,
        description: descriptionInput.value,
        status: statusInput.value
    };

    if (taskIdInput.value) {
        // Update task
        await fetch(apiUrl + taskIdInput.value + '/', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskData)
        });
        taskForm.querySelector('button').textContent = 'Add Task';
    } else {
        // Create task
        await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskData)
        });
    }

    taskIdInput.value = '';
    taskForm.reset();
    fetchTasks();
});

// Edit task
async function editTask(id) {
    const res = await fetch(apiUrl + id + '/');
    const task = await res.json();
    taskIdInput.value = task.id;
    titleInput.value = task.title;
    descriptionInput.value = task.description;
    statusInput.value = task.status;
    taskForm.querySelector('button').textContent = 'Update Task';
}

// Delete task
async function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        await fetch(apiUrl + id + '/', { method: 'DELETE' });
        fetchTasks();
    }
}

// Load tasks on page load
fetchTasks();