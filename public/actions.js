const form = document.getElementById('productForm');
const tableBody = document.getElementById('productTableBody');

// Fetch and display products
async function loadProducts() {
    tableBody.innerHTML = '';
    const response = await fetch('/api/products');
    const result = await response.json();

    result.data.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td><button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button></td>
            `;
        tableBody.appendChild(row);
    });
}

// Add a new product
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;

    await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price })
    });

    form.reset();
    loadProducts();
});

// Delete a product
async function deleteProduct(id) {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    loadProducts();
}

// *** Start Drag n Drop
const taskItems = document.querySelectorAll('.item');
const taskTarget = document.querySelectorAll('.target');
let SourceItem;
let tDiv;

taskItems.forEach(item => {
    item.addEventListener('dragstart', dragStart);
});

taskTarget.forEach(target => {
    // target.addEventListener('dragenter', dragEnter);
    target.addEventListener('dragover', dragOver);
    target.addEventListener('dragleave', dragLeave);
    target.addEventListener('drop', dragDrop);
})

function dragStart() {
    // console.log('drag Start', this);
    SourceItem = this;
}

// function dragEnter() {
// console.log('drag Enter');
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

// Initial load on page view
loadProducts();