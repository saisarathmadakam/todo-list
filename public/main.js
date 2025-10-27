const api = '/api/todos';

async function load() {
  const res = await fetch(api), data = await res.json();
  list.innerHTML = data.map(d => 
    `<li>${d.text} <button onclick="del(${d.id})">Delete</button></li>`
  ).join('');
}

f.onsubmit = async e => {
  e.preventDefault();
  const text = t.value.trim();
  if (!text) return;
  await fetch(api, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ text }) });
  t.value = ''; load();
};

async function del(id) {
  await fetch(api + '/' + id, { method: 'DELETE' });
  load();
}

load();
