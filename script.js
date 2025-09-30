const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskTime = document.getElementById('task-time');
const taskList = document.getElementById('task-list');

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask(taskInput.value, taskTime.value);
  taskInput.value = '';
  taskTime.value = '';
});

function addTask(text, time) {
  const li = document.createElement('li');

  const taskText = document.createElement('span');
  taskText.textContent = '${text} — ${new Date(time).toLocaleString()'};

  const actions = document.createElement('div');
  actions.classList.add('task-actions');

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✔';
  completeBtn.onclick = () => {
    taskText.classList.toggle('completed');
  };

  const editBtn = document.createElement('button');
  editBtn.textContent = '✏';
  editBtn.onclick = () => {
    const newText = prompt('Edit your task:', text);
    if (newText) {
      taskText.textContent = '${newText} — ${new Date(time).toLocaleString()}';
    }
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.onclick = () => {
    taskList.removeChild(li);
  };

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(taskText);
  li.appendChild(actions);
  taskList.appendChild(li);
}