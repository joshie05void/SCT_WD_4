document.addEventListener('DOMContentLoaded', () => {
    // Select DOM elements
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskDateInput = document.getElementById('task-date');
    const taskTimeInput = document.getElementById('task-time');
    const taskList = document.getElementById('task-list');

    // Load tasks from local storage on page load
    loadTasks();

    // Event listener for form submission
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        addTask(taskInput.value, taskDateInput.value, taskTimeInput.value);
        taskInput.value = '';
        taskDateInput.value = '';
        taskTimeInput.value = '';
    });

    // Function to add a new task
    function addTask(taskText, taskDate, taskTime, isCompleted = false) {
        if (taskText.trim() === '') {
            alert('Please enter a task.');
            return;
        }

        // Create list item
        const li = document.createElement('li');
        li.className = 'task-item';
        if (isCompleted) {
            li.classList.add('completed');
        }

        // Create task details container
        const taskDetails = document.createElement('div');
        taskDetails.className = 'task-details';

        // Create task text span
        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.textContent = taskText;

        // Create date/time span
        const dateTimeSpan = document.createElement('span');
        dateTimeSpan.className = 'task-datetime';
        if (taskDate || taskTime) {
            dateTimeSpan.textContent = `${taskDate} ${taskTime}`.trim();
        }

        taskDetails.appendChild(textSpan);
        taskDetails.appendChild(dateTimeSpan);

        // Create action buttons container
        const taskActions = document.createElement('div');
        taskActions.className = 'task-actions';
        
        // Complete checkbox - CHANGED
        const completeCheckbox = document.createElement('input');
        completeCheckbox.type = 'checkbox';
        completeCheckbox.className = 'complete-checkbox';
        completeCheckbox.checked = isCompleted;
        completeCheckbox.addEventListener('change', () => {
            li.classList.toggle('completed', completeCheckbox.checked);
            saveTasks();
        });

        // Edit button - CHANGED
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.innerHTML = '?'; // Replaced emoji
        editBtn.addEventListener('click', () => {
            const newText = prompt('Edit your task:', textSpan.textContent);
            if (newText !== null && newText.trim() !== '') {
                textSpan.textContent = newText;
                saveTasks();
            }
        });

        // Delete button - CHANGED
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '-'; // Replaced emoji
        deleteBtn.addEventListener('click', () => {
            taskList.removeChild(li);
            saveTasks();
        });

        taskActions.appendChild(completeCheckbox);
        taskActions.appendChild(editBtn);
        taskActions.appendChild(deleteBtn);

        // Append elements to list item and list
        li.appendChild(taskDetails);
        li.appendChild(taskActions);
        taskList.appendChild(li);

        saveTasks();
    }

    // Function to save all tasks to local storage
    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('.task-item').forEach(taskItem => {
            tasks.push({
                text: taskItem.querySelector('.task-text').textContent,
                date: taskItem.querySelector('.task-datetime').textContent.split(' ')[0] || '',
                time: taskItem.querySelector('.task-datetime').textContent.split(' ')[1] || '',
                completed: taskItem.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Function to load tasks from local storage
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks'));
        if (tasks) {
            tasks.forEach(task => addTask(task.text, task.date, task.time, task.completed));
        }
    }
});