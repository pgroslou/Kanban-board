const form = document.getElementById('productForm');

// Fetch and display products
async function loadProducts() {

    const response = await fetch('/tasks');
    const result = await response.json();

    const todoBody = document.getElementById('TODO');
    const doingBody = document.getElementById('DOING');
    const doneBody = document.getElementById('DONE');

    const todos = result.data.filter(todo => todo.taskStatus === 'To Dos');
    todoBody.innerHTML = '<span>To Dos</span>';

    todos.forEach(task => {
        const item = document.createElement('div');
        item.textContent = task.taskName;
        item.setAttribute('draggable', 'true');
        item.classList.add('item');

        todoBody.appendChild(item);
    });

    const doings = result.data.filter(todo => todo.taskStatus === 'Doing');
    doingBody.innerHTML = '<span>Doing</span>';

    doings.forEach(task => {
        const item = document.createElement('div');
        item.textContent = task.taskName;
        item.setAttribute('draggable', 'true');
        item.classList.add('item');

        doingBody.appendChild(item);

    });

    const done = result.data.filter(todo => todo.taskStatus === 'Done');
    doneBody.innerHTML = '<span>Done</span>';

    done.forEach(task => {
        const item = document.createElement('div');
        item.textContent = task.taskName;
        item.setAttribute('draggable', 'true');
        item.classList.add('item');

        doneBody.appendChild(item);
    });

    addEventListeners();
}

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

// Initial load on page view
async function listTasks() {
    await loadProducts();
}

listTasks();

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

function dragStart() {
    // console.log('drag Start', this);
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
    // console.log('drag Drop', tDiv);
    tDiv.appendChild(SourceItem);
    tDiv.classList.remove('over');
    SourceItem = null;
}
// *** End Drag n Drop

