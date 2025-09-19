document.addEventListener('DOMContentLoaded', () => {
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const dateInput = document.getElementById('date-input');
  const todoList = document.getElementById('todo-list');
  const filterForm = document.getElementById('filter-form');
  const searchInput = document.getElementById('search-input');
  const filterBtn = document.getElementById('filter-btn');
  const formError = document.getElementById('form-error');
  const filterButtons = document.querySelectorAll('.task-filter-btn');

  let todos = [];
  let searchFilteredTodos = [];
  let currentFilter = 'all';

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  function getFilteredTodos() {
    let filtered = [...searchFilteredTodos];
    if (currentFilter === 'pending') {
      filtered = filtered.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    }
    return filtered;
  }

  function renderTodos() {
    const todosToRender = getFilteredTodos();
    todoList.innerHTML = '';
    if (todosToRender.length === 0) {
      todoList.innerHTML = `<li style="text-align:center;color:#a0aec0;">No to-dos found.</li>`;
      return;
    }
    todosToRender.forEach((todo, idx) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div style="flex:1;">
          <div class="todo-title${todo.completed ? ' completed' : ''}">${todo.text}</div>
          <div class="todo-date">Due: ${formatDate(todo.date)}</div>
        </div>
        <div>
          <button data-idx="${idx}" class="btn btn-complete${todo.completed ? ' completed' : ''}" title="Mark as completed">${todo.completed ? 'Completed' : 'Complete'}</button>
          <button data-idx="${idx}" class="delete-btn" title="Delete">
            <svg xmlns="http://www.w3.org/2000/svg" class="inline" style="height:1.2em;width:1.2em;" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      `;
      todoList.appendChild(li);
    });
  }

  function validateInput(text, date) {
    if (!text.trim()) {
      return 'To-Do cannot be empty.';
    }
    if (!date) {
      return 'Please select a date.';
    }
    return '';
  }

  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value;
    const date = dateInput.value;
    const error = validateInput(text, date);
    if (error) {
      formError.textContent = error;
      formError.classList.remove('hidden');
      return;
    }
    formError.classList.add('hidden');
    todos.push({ text, date, completed: false });
    searchFilteredTodos = [...todos];
    renderTodos();
    todoForm.reset();
  });

  todoList.addEventListener('click', (e) => {
    const idx = e.target.closest('button')?.dataset.idx;
    if (e.target.closest('.delete-btn')) {
      const todoToDelete = getFilteredTodos()[idx];
      const realIdx = todos.findIndex(t => t.text === todoToDelete.text && t.date === todoToDelete.date && t.completed === todoToDelete.completed);
      todos.splice(realIdx, 1);
      searchFilteredTodos = [...todos];
      renderTodos();
    }
    if (e.target.closest('.btn-complete')) {
      const todoToToggle = getFilteredTodos()[idx];
      const realIdx = todos.findIndex(t => t.text === todoToToggle.text && t.date === todoToToggle.date && t.completed === todoToToggle.completed);
      todos[realIdx].completed = !todos[realIdx].completed;
      searchFilteredTodos = [...todos];
      renderTodos();
    }
  });

  filterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchText = searchInput.value.toLowerCase();
    searchFilteredTodos = todos.filter(todo => todo.text.toLowerCase().includes(searchText));
    renderTodos();
  });

  filterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const searchText = searchInput.value.toLowerCase();
    searchFilteredTodos = todos.filter(todo => todo.text.toLowerCase().includes(searchText));
    renderTodos();
  });

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTodos();
    });
  });

  filterButtons[0].classList.add('active');
  searchFilteredTodos = [...todos];

 
  renderTodos();
});