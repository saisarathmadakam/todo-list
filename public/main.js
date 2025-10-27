const api = '/api/todos';

async function fetchTodos() {
  const res = await fetch(api);
  return await res.json();
}

function renderTodos(todos) {
  const ul = document.getElementById('todoList');
  ul.innerHTML = '';
  todos.forEach(t => {
    const li = document.createElement('li');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = t.done;
    cb.addEventListener('change', async () => {
      await fetch(`${api}/${t.id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ done: cb.checked })
      });
      load();
    });

    const span = document.createElement('span');
    span.textContent = t.text;
    if (t.done) span.classList.add('done');

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', async () => {
      await fetch(`${api}/${t.id}`, { method: 'DELETE' });
      load();
    });

    li.append(cb, span, del);
    ul.appendChild(li);
  });
}

async function load() {
  const todos = await fetchTodos();
  renderTodos(todos);
}

document.getElementById('todoForm').addEventListener('submit', async e => {
  e.preventDefault();
  const input = document.getElementById('todoInput');
  const text = input.value.trim();
  if (!text) return;
  await fetch(api, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ text })
  });
  input.value = '';
  load();
});

load();
