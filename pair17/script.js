let taskInput = document.querySelector('#taskInput');
let addBtn = document.querySelector('#addBtn');
let taskList = document.querySelector('#taskList');
let taskCounter = document.querySelector('#taskCounter');

function addTask() {
    let text = taskInput.value.trim();
    if (text===""){
        alert("Please enter a valid task");
        return;
    }
    let li = document.createElement('li');

    li.classList.add('task');
    let span = document.createElement('span');
    span.classList.add('task-text');
    span.textContent = text;


    let doneBtn = document.createElement('button');
    doneBtn.textContent = 'Done';
    doneBtn.addEventListener('click', ()=>{
        li.classList.toggle('done');
    });


    let editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('editBtn');

    editBtn.addEventListener('click', ()=>{
        li.classList.toggle('edit');
    })

    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('deleteBtn');

    li.append(span, doneBtn, editBtn, deleteBtn);
    taskList.appendChild(li);
    taskInput.value = '';

}
addBtn.addEventListener('click', addTask);