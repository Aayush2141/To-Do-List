// TO-DO LIST — app.js

const STORAGE_KEY = 'todo_tasks';

let tasks = [];

const taskInput      = document.getElementById('taskInput');
const addBtn         = document.getElementById('addBtn');
const taskList       = document.getElementById('taskList');
const emptyMsg       = document.getElementById('emptyMsg');
const footer         = document.getElementById('footer');
const remainingCount = document.getElementById('remainingCount');
const clearBtn       = document.getElementById('clearBtn');

// ---- LocalStorage ----
function loadTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  tasks = stored ? JSON.parse(stored) : [];
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ---- Helpers ----
function makeId() {
  return Date.now() + '-' + Math.floor(Math.random() * 10000);
}

// ---- Render ----
function render() {
  taskList.innerHTML = '';

  const active = tasks.filter(t => !t.done).length;
  const hasDone = tasks.some(t => t.done);

  // Empty state
  if (tasks.length === 0) {
    emptyMsg.style.display = 'block';
    footer.style.display = 'none';
    return;
  }

  emptyMsg.style.display = 'none';
  footer.style.display = 'flex';
  remainingCount.textContent = `${active} task${active !== 1 ? 's' : ''} left`;
  clearBtn.style.display = hasDone ? 'inline' : 'none';

  // Build task rows
  tasks.forEach(function(task) {
    const li = document.createElement('li');
    if (task.done) li.className = 'done';

    // Circle checkbox
    const circle = document.createElement('div');
    circle.className = 'check-circle';
    circle.innerHTML = '<svg width="9" height="7" viewBox="0 0 9 7" fill="none"><path d="M1 3.5L3.5 6L8 1" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    // Task text
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.className = 'del';
    delBtn.textContent = '✕';
    delBtn.onclick = function(e) {
      e.stopPropagation();
      deleteTask(task.id);
    };

    // Click row to toggle
    li.onclick = function() {
      toggleTask(task.id);
    };

    li.appendChild(circle);
    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

// ---- Actions ----
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.style.borderColor = '#ef4444';
    setTimeout(function() { taskInput.style.borderColor = ''; }, 600);
    taskInput.focus();
    return;
  }

  tasks.unshift({ id: makeId(), text: text, done: false });
  saveTasks();
  render();
  taskInput.value = '';
  taskInput.focus();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
}

// ---- Events ----
addBtn.onclick = function() { addTask(); };

taskInput.onkeydown = function(e) {
  if (e.key === 'Enter') addTask();
};

clearBtn.onclick = function() { clearCompleted(); };

// ---- Start ----
loadTasks();
render();
