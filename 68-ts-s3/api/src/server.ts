import express from 'express';
import {
  documentLink,
  exportForTenant,
  listDocuments,
  removeDocument,
  saveDocument,
  saveThumbnail,
} from './storage';

const app = express();
app.use(express.raw({ type: '*/*', limit: '50mb' }));

app.post('/api/documents/:key', async (req, res) => {
  await saveDocument(req.params.key, req.body);
  await saveThumbnail(req.params.key, req.body);
  res.status(201).json({ key: req.params.key });
});

app.get('/api/documents', async (_req, res) => {
  res.json({ keys: await listDocuments() });
});

app.get('/api/documents/:key/link', async (req, res) => {
  res.json({ url: await documentLink(req.params.key) });
});

app.delete('/api/documents/:key', async (req, res) => {
  await removeDocument(req.params.key);
  res.status(204).end();
});

app.post('/api/tenants/:tenant/export', async (req, res) => {
  await exportForTenant(req.params.tenant, 'export.zip', req.body);
  res.status(202).end();
});

app.listen(8080);
