import express from 'express';

const app = express();
app.use(express.json());

app.get('/api/orders', (_req, res) => res.json({ orders: [] }));
app.post('/api/orders', (_req, res) => res.status(201).json({ id: 1 }));
app.get('/api/orders/:id', (req, res) => res.json({ id: req.params.id }));
app.get('/api/settings', (_req, res) => res.json({}));

app.listen(8080);
