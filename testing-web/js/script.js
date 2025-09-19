document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const filterDate = document.getElementById('filter-date');
    const clearFilterBtn = document.getElementById('clear-filter');

    let todos = [];

    // Load todos from localStorage if available
    if (localStorage.getItem('todos')) {
        todos = JSON.parse(localStorage.getItem('todos'));
        renderTodos(todos);
    }

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const todoText = todoInput.value.trim();
        const todoDate = dateInput.value;

        // Validate inputs
        if (!todoText) {
            alert('Please enter a to-do item.');
            return;
        }
        if (!todoDate) {
            alert('Please select a date.');
            return;
        }
        const today = new Date().setHours(0,0,0,0);
        const selectedDate = new Date(todoDate).setHours(0,0,0,0);
        if (selectedDate < today) {
            alert('Date cannot be in the past.');
            return;
        }

        const newTodo = {
            id: Date.now(),
            text: todoText,
            date: todoDate
        };

        todos.push(newTodo);
        saveTodos();
        renderTodos(todos);

        todoForm.reset();
    });

    function renderTodos(todosToRender) {
        todoList.innerHTML = '';

        if (todosToRender.length === 0) {
            todoList.innerHTML = '<li>No to-dos found.</li>';
            return;
        }

        todosToRender.forEach(todo => {
            const li = document.createElement('li');
            li.textContent = `${todo.text} - Due: ${todo.date}`;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', () => {
                todos = todos.filter(t => t.id !== todo.id);
                saveTodos();
                renderTodos(todos);
            });

            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Filter todos by date
    filterDate.addEventListener('change', () => {
        const filterVal = filterDate.value;
        if (filterVal) {
            const filtered = todos.filter(todo => todo.date === filterVal);
            renderTodos(filtered);
        } else {
            renderTodos(todos);
        }
    });

    clearFilterBtn.addEventListener('click', () => {
        filterDate.value = '';
        renderTodos(todos);
    });
});