const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));

let todos = [], id = 1;

app.get('/api/todos', (req, res) => res.json(todos));
app.post('/api/todos', (req, res) => {
  const t = (req.body.text || '').trim();
  if (t) todos.push({ id: id++, text: t });
  res.sendStatus(201);
});
app.delete('/api/todos/:id', (req, res) => {
  todos = todos.filter(x => x.id != req.params.id);
  res.sendStatus(200);
});

app.listen(3000, () => console.log('http://localhost:3000'));
