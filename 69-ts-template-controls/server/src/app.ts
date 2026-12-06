import express from 'express';

const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views');
app.use(express.json());

// Pages: the server renders the markup the client's delegated listeners act on.
app.get('/', (_req, res) => res.render('editor', { title: 'New post' }));
app.get('/posts/:id', (req, res) => res.render('post', { id: req.params.id }));

// The API the client calls.
app.post('/api/posts', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.post('/api/posts/:id/publish', (req, res) => res.json({ id: req.params.id, published: true }));
app.delete('/api/posts/:id', (_req, res) => res.status(204).end());

app.listen(3000);
