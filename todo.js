const $ = selector => document.querySelector(selector);
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  const listEl = $('#task-list');
  const emptyState = $('#empty-state');
  listEl.innerHTML = '';

  if (tasks.length === 0) {
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    const titleDiv = document.createElement('div');
    titleDiv.className = 'task-title';
    titleDiv.addEventListener('click', () => toggleTask(task.id));

    const icon = document.createElement('i');
    icon.className = task.completed ? 'fa-solid fa-circle-check rotate' : 'fa-regular fa-circle';
    titleDiv.appendChild(icon);

    const span = document.createElement('span');
    span.textContent = task.text;
    titleDiv.appendChild(span);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    const delBtn = document.createElement('button');
    delBtn.innerHTML = '<i class=\"fa-solid fa-trash\"></i>';
    delBtn.title = 'Delete';
    delBtn.addEventListener('click', () => deleteTask(task.id));
    actionsDiv.appendChild(delBtn);

    li.appendChild(titleDiv);
    li.appendChild(actionsDiv);
    listEl.appendChild(li);
  });
}

function addTask(text) {
  const newTask = {
    id: Date.now(),
    text,
    completed: false,
  };
  tasks.push(newTask);
  saveAndRender();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveAndRender();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

$('#add-btn').addEventListener('click', () => {
  const input = $('#task-input');
  const text = input.value.trim();
  if (text) {
    addTask(text);
    input.value = '';
    input.focus();
  }
});

$('#task-input').addEventListener('keyup', e => {
  if (e.key === 'Enter') {
    $('#add-btn').click();
  }
});

renderTasks();
