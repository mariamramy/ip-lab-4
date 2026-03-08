
class Task {
    constructor(description) {
        this.description = description;
        this.completed = false;
    }
}

const tasks = [];

const taskInput = document.getElementById('input');
const addTaskButton = document.getElementById('add');
const taskList = document.getElementById('task-list');

addTaskButton.addEventListener('click', addTask);

function addTask() {
    const description = taskInput.value.trim(); // read and clean the input
    if (description) {                          // only add if input is not empty
        tasks.push(new Task(description));      // create task object and store it
        taskInput.value = '';                   // clear the input field
        renderTasks();                          // update the page
    }
    taskInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});
}

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
// Create a new <li> for this task
    const taskItem = document.createElement('li');
    taskItem.textContent = task.description; //display the task text
    taskItem.dataset.index = index;  // tag it with its array index

    // Toggle completion when the task is clicked
    taskItem.addEventListener('click', function() { //gluing the click on it
        const i = this.dataset.index;
        tasks[i].completed = !tasks[i].completed;
        renderTasks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click', function(event) {
    event.stopPropagation();  // stops the <li> click from firing
    tasks.splice(index, 1);
    renderTasks();
});
    taskItem.appendChild(deleteBtn);   // attach delete button inside the <li>
    
 if (task.completed) {                            // is it done?
        taskItem.classList.add('completed');         // add strikethrough class
    }

    taskList.appendChild(taskItem);                  // put it in the list
});
}
