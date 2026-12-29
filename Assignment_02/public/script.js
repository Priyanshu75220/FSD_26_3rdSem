const API_URL = '/api/books';

const bookGrid = document.getElementById('bookGrid');
const emptyState = document.getElementById('emptyState');
const modalBackdrop = document.getElementById('modalBackdrop');
const bookForm = document.getElementById('bookForm');
const toast = document.getElementById('toast');

let books = [];
let toastTimer;

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Something went wrong.');
    return data;
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateStats() {
    document.getElementById('totalBooks').textContent = books.length;
    document.getElementById('totalCategories').textContent = new Set(books.map(book => book.category.toLowerCase())).size;
    document.getElementById('latestYear').textContent = books.length ? Math.max(...books.map(book => book.year)) : '—';
    document.getElementById('bookCount').textContent = `${books.length} ${books.length === 1 ? 'book' : 'books'}`;
}

function renderBooks(list = books) {
    bookGrid.innerHTML = '';
    emptyState.hidden = list.length !== 0;

    list.forEach(book => {
        const card = document.createElement('article');
        card.className = 'book-card';

        const cover = document.createElement('div');
        cover.className = 'book-cover';
        cover.textContent = book.title.trim().charAt(0).toUpperCase();

        const category = document.createElement('span');
        category.className = 'book-category';
        category.textContent = book.category;

        const title = document.createElement('h3');
        title.className = 'book-title';
        title.textContent = book.title;

        const author = document.createElement('p');
        author.className = 'book-author';
        author.textContent = `by ${book.author}`;

        const meta = document.createElement('div');
        meta.className = 'book-meta';

        const year = document.createElement('span');
        year.textContent = `Published ${book.year}`;

        const actions = document.createElement('div');
        actions.className = 'book-actions';

        const editButton = document.createElement('button');
        editButton.className = 'icon-btn';
        editButton.type = 'button';
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', () => openEditModal(book));

        const deleteButton = document.createElement('button');
        deleteButton.className = 'icon-btn';
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => deleteBook(book.id));

        actions.append(editButton, deleteButton);
        meta.append(year, actions);
        card.append(cover, category, title, author, meta);
        bookGrid.appendChild(card);
    });
}

async function loadBooks() {
    try {
        books = await request(API_URL);
        updateStats();
        const search = document.getElementById('searchInput').value.trim().toLowerCase();
        renderBooks(books.filter(book =>
            [book.title, book.author, book.category].some(value => value.toLowerCase().includes(search))
        ));
    } catch (error) {
        showToast(error.message);
    }
}

function openAddModal() {
    bookForm.reset();
    document.getElementById('bookId').value = '';
    document.getElementById('modalTitle').textContent = 'Add a new book';
    document.getElementById('saveBookBtn').textContent = 'Save book';
    document.getElementById('formError').textContent = '';
    modalBackdrop.hidden = false;
    document.getElementById('title').focus();
}

function openEditModal(book) {
    bookForm.reset();
    document.getElementById('bookId').value = book.id;
    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('category').value = book.category;
    document.getElementById('year').value = book.year;
    document.getElementById('modalTitle').textContent = 'Update book details';
    document.getElementById('saveBookBtn').textContent = 'Update book';
    document.getElementById('formError').textContent = '';
    modalBackdrop.hidden = false;
    document.getElementById('title').focus();
}

function closeModal() {
    modalBackdrop.hidden = true;
}

bookForm.addEventListener('submit', async event => {
    event.preventDefault();
    const id = document.getElementById('bookId').value;
    const book = {
        title: document.getElementById('title').value.trim(),
        author: document.getElementById('author').value.trim(),
        category: document.getElementById('category').value.trim(),
        year: Number(document.getElementById('year').value)
    };

    try {
        const result = await request(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? 'PUT' : 'POST',
            body: JSON.stringify(book)
        });
        closeModal();
        showToast(result.message);
        await loadBooks();
    } catch (error) {
        document.getElementById('formError').textContent = error.message;
    }
});

async function deleteBook(id) {
    const book = books.find(item => item.id === id);
    if (!book || !window.confirm(`Delete "${book.title}" from your library?`)) return;

    try {
        const result = await request(`${API_URL}/${id}`, { method: 'DELETE' });
        showToast(result.message);
        await loadBooks();
    } catch (error) {
        showToast(error.message);
    }
}

document.getElementById('addBookBtn').addEventListener('click', openAddModal);
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', event => {
    if (event.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modalBackdrop.hidden) closeModal();
});
document.getElementById('searchInput').addEventListener('input', event => {
    const search = event.target.value.trim().toLowerCase();
    renderBooks(books.filter(book =>
        [book.title, book.author, book.category].some(value => value.toLowerCase().includes(search))
    ));
});

loadBooks();