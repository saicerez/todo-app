// Get elements
const newTaskInput = document.getElementById('new-task');
const addTaskButton = document.getElementById('add-task');
const tasksList = document.getElementById('tasks');

// helper to create a task item
function createTaskItem(text) {
  const li = document.createElement('li');
  // create completion checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed', checkbox.checked);
  });

  const span = document.createElement('span');
  span.textContent = text;
  span.addEventListener('click', () => {
    // clicking the text toggles the checkbox
    checkbox.checked = !checkbox.checked;
    li.classList.toggle('completed', checkbox.checked);
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', () => {
    // trigger fade-out animation
    li.classList.add('fade-out');
    // wait for animation to finish before removing
    li.addEventListener('animationend', () => {
      if (li.parentElement === tasksList) {
        tasksList.removeChild(li);
      }
    });
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  return li;
}

// add task handler
function addTask() {
  const text = newTaskInput.value.trim();
  if (text === '') return;
  const taskItem = createTaskItem(text);
  tasksList.appendChild(taskItem);
  newTaskInput.value = '';
}

addTaskButton.addEventListener('click', addTask);

// support pressing Enter in input
newTaskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});
