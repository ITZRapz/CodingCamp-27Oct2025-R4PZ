let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos(filter = 'all') {
    const tbody = document.getElementById('todo-body');
    tbody.innerHTML = '';
    todos.forEach((todo, index) => {
        if (filter !== 'all' && todo.status !== filter) return;
        const row = document.createElement('tr');
        row.className = todo.status;
        row.innerHTML = `
            <td class="border-b border-gray-200 p-4">${todo.text}</td>
            <td class="border-b border-gray-200 p-4">${todo.date}</td>
            <td class="border-b border-gray-200 p-4">
                <select class="status-select" onchange="updateStatus(${index}, this.value)">
                    <option value="belum" ${todo.status === 'belum' ? 'selected' : ''}>Belum Dikerjakan</option>
                    <option value="sedang" ${todo.status === 'sedang' ? 'selected' : ''}>Sedang Dikerjakan</option>
                    <option value="selesai" ${todo.status === 'selesai' ? 'selected' : ''}>Selesai</option>
                </select>
            </td>
            <td class="border-b border-gray-200 p-4"><button class="delete-btn" onclick="deleteTodo(${index})">Hapus</button></td>
        `;
        tbody.appendChild(row);
    });
}

function addTodo() {
    const input = document.getElementById('todo-input');
    const dateInput = document.getElementById('todo-date');
    const notification = document.getElementById('notification');
    const message = document.getElementById('notification-message');

    // Validasi: Cek jika todo atau tanggal kosong
    if (!input.value.trim()) {
        showNotification('Silakan masukkan todo item!', notification, message);
        return;
    }
    if (!dateInput.value) {
        showNotification('Silakan pilih tanggal!', notification, message);
        return;
    }

    // Jika valid, tambahkan todo
    todos.push({ text: input.value, date: dateInput.value, status: 'belum' });
    localStorage.setItem('todos', JSON.stringify(todos));
    input.value = '';
    dateInput.value = '';
    renderTodos();
}

function showNotification(text, notification, message) {
    message.textContent = text;
    notification.classList.remove('hidden');
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000); // Hilang setelah 3 detik
}

function updateStatus(index, status) {
    todos[index].status = status;
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

function clearAllTodos() {
    todos = [];
    localStorage.removeItem('todos');
    renderTodos();
}

function filterTodos() {
    const filter = document.getElementById('filter-select').value;
    renderTodos(filter);
}

// Render awal
renderTodos();