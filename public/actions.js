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

    if (list === 'TODO') {
        body.innerHTML = `<i class="ph-bold ph-list-dashes title-icon"></i><span>${list}s</span>`;
    } else if (list === 'DOING') {
        body.innerHTML = `<i class="ph-bold ph-clock title-icon"></i><span>${list}</span>`;
    } else if (list === 'DONE') {
        body.innerHTML = `<i class="ph-bold ph-check-fat title-icon"></i><span>${list}</span>`;
    }

    todos.forEach(task => {
        const item = document.createElement('div');

        item.innerHTML = `<div>${task.taskName}</div> 
        <div>        
            <i class="ph-bold ph-x" onclick="deleteTask(${task.id})"></i>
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

    cleartheForm();
    loadProducts();
    ActionMsg('Task Updated Successfully!');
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

    cleartheForm();
    loadProducts();
    ActionMsg('Task Added Successfully!');
});

function deleteTask(id) {

    const modal = document.getElementById("delModal");
    const btnYes = document.getElementById("btnDelYes");
    const btnNo = document.getElementById("btnDelNo");
    const delMsg = `Are you sure you want to Delete this task?`;
    document.getElementById('delMsg').textContent = delMsg;

    modal.showModal();

    btnNo.addEventListener('click', () => {
        modal.close();
    });

    btnYes.addEventListener('click', async (e) => {
        await fetch(`/tasks/${id}`, { method: 'DELETE' });

        modal.close();

        loadProducts();
        ActionMsg('Task Deleted!');
    });
}

loadProducts();

// *** Start Drag n Drop
let SourceItem;
let tDiv;
let prevItemId = 0;
let pItem;
let itemId;

function addEventListeners() {
    const taskItems = document.querySelectorAll('.item');
    const taskTarget = document.querySelectorAll('.target');

    taskItems.forEach(item => {
        item.addEventListener('dragstart', dragStart);
        item.addEventListener('mousedown', () => {
            item.classList.toggle('selected');
            itemId = item.getAttribute('data-id');

            if (prevItemId !== itemId && prevItemId !== 0) {
                pItem.classList.remove('selected');
            }

            prevItemId = itemId;
            pItem = item;

            loadTask(itemId);
        });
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
    SourceItem.classList.remove('selected');
    cleartheForm();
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

function ActionMsg(msg) {
    if (msg === '') {
        document.getElementById('ActionMsg').textContent = ``;
    } else {
        document.getElementById('ActionMsg').textContent = `${msg}`;
    }
}

// Clear the Form
function cleartheForm() {
    form.reset();
    ActionMsg('');
}
