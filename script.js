
let tasks = [];


const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');


function renderTasks() {
    
    taskList.innerHTML = '';

   
    if (tasks.length === 0) {
        taskList.innerHTML = '<li>No tasks available</li>';
        return;
    }

   
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text; 

        
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete');
        deleteButton.addEventListener('click', () => deleteTask(index));  
        li.appendChild(deleteButton);

       
        taskList.appendChild(li);
    });
}


addTaskButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();  

    if (taskText === '') {  
        alert("Please enter a valid task!");
        return;
    }

   
    tasks.push({ text: taskText });

   
    taskInput.value = '';

    
    renderTasks();
});


function deleteTask(index) {
    
    tasks.splice(index, 1);

    
    renderTasks();
}


renderTasks();