// Selecting DOM elements
const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Event Listener: Add Task
addBtn.addEventListener('click', () => {
  const taskText = input.value.trim();
  if (taskText !== '') {
    addTask(taskText);
    input.value = '';
    input.focus();
  }
});

// Function to create and append task item
function addTask(text) {
  const li = document.createElement('li');
  li.className = 'task-item';

  const span = document.createElement('span');
  span.textContent = text;

  // Toggle complete on click
  span.addEventListener('click', () => {
    li.classList.toggle('completed'); // toggle class
  });

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'X';
  removeBtn.className = 'remove-btn';
  removeBtn.addEventListener('click', () => {
    li.remove(); // delete task
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  taskList.appendChild(li);
}
