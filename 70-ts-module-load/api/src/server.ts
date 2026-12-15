import express from 'express';

const app = express();
app.use(express.json());

app.post('/api/visits', (_req, res) => res.status(204).end());
app.get('/api/reports', (_req, res) => res.json({ reports: [] }));
app.get('/api/reports/warm', (_req, res) => res.status(204).end());
app.post('/api/export/prepare', (_req, res) => res.status(204).end());
app.post('/api/export', (_req, res) => res.status(202).json({ id: 1 }));

app.listen(3000);
