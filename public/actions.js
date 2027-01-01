const form = document.getElementById('productForm');
let result;

// Fetch and display products
async function loadProducts() {

    const response = await fetch('/tasks');
    result = await response.json();

    const todoBody = document.getElementById('TODO');
    const doingBody = document.getElementById('DOING');
    const doneBody = document.getElementById('DONE');

    listTodos('TODO', todoBody);
    listTodos('DOING', doingBody);
    listTodos('DONE', doneBody);

    addEventListeners();
}

function listTodos(list, body) {

    const todos = result.data.filter(todo => todo.taskStatus === list);
    body.innerHTML = `<span>${list}</span>`;

    todos.forEach(task => {
        const item = document.createElement('div');
        // item.textContent = task.taskName;
        item.innerHTML = `<div>${task.taskName}</div> 
        <div>
        <i class="ph-bold ph-pencil" onclick="loadTask(${task.id})"></i>
        <i class="ph-bold ph-x" onclick="deleteProduct(${task.id})"></i>
        </div>`;
        item.setAttribute('draggable', 'true');
        item.setAttribute('data-id', task.id);
        item.classList.add('item');

        body.appendChild(item);
    });
}

async function loadTask(id) {

    const response = await fetch(`/task/${id}`);
    const result = await response.json();

    document.getElementById('id').value = result.data[0].id;
    document.getElementById('taskName').value = result.data[0].taskName;
    document.getElementById('taskStatus').value = result.data[0].taskStatus;
    document.getElementById('taskDetails').value = result.data[0].taskDetails;
}

const btnUpdateTask = document.getElementById('updateTask');
const submitter = document.querySelector("#submitter");

btnUpdateTask.addEventListener('click', async (e) => {

    e.preventDefault();
    const formData = new FormData(form, submitter);
    const id = formData.get('id');

    await fetch(`/task/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id, taskName: formData.get('taskName'), taskStatus: formData.get('taskStatus'), taskDetails: formData.get('taskDetails') })
    });

    form.reset();
    loadProducts();
});

// Add a new product
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const taskName = document.getElementById('taskName').value;
    const taskStatus = document.getElementById('taskStatus').value;
    const taskDetails = document.getElementById('taskDetails').value;

    await fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskName, taskStatus, taskDetails })
    });

    form.reset();

    loadProducts();
});

// Delete a product
async function deleteProduct(id) {
    await fetch(`/tasks/${id}`, { method: 'DELETE' });
    loadProducts();
}

loadProducts();

// *** Start Drag n Drop
let SourceItem;
let tDiv;

function addEventListeners() {
    const taskItems = document.querySelectorAll('.item');
    const taskTarget = document.querySelectorAll('.target');

    taskItems.forEach(item => {
        item.addEventListener('dragstart', dragStart);
    });

    taskTarget.forEach(target => {
        // target.addEventListener('dragenter', dragEnter);
        target.addEventListener('dragover', dragOver);
        target.addEventListener('dragleave', dragLeave);
        target.addEventListener('drop', dragDrop);
    });
}

let taskID;
function dragStart() {
    taskID = this.getAttribute('data-id');

    SourceItem = this;
}

// function dragEnter() {
//     console.log('drag Enter');
// }

function dragOver(e) {
    e.preventDefault();
    tDiv = this;
    tDiv.classList.add('over');
    // console.log('drag Over', tDiv);
}

function dragLeave() {
    tDiv.classList.remove('over');
    // console.log('drag Leave');
}

function dragDrop() {
    // console.log('drag Drop', this.id);

    tDiv.appendChild(SourceItem);

    updateTaskStatus(taskID, this.id);

    tDiv.classList.remove('over');
    SourceItem = null;
}

async function updateTaskStatus(taskid, target) {

    let url = `/taskstatus/${taskid}`;

    await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskStatus: target })
    });
}

// *** End Drag n Drop
