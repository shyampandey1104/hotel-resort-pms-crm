import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { loadStore, saveStore } from './db/store.js';

const app = express();
const PORT = process.env.PORT || 8005;
const VALID_MODULES = ["reservations", "rooms", "banquets", "housekeeping"];

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'hotel-resort-pms-crm' });
});

app.get('/api/dashboard', (_req, res) => {
  const store = loadStore();
  const counts = {};
  for (const key of VALID_MODULES) {
    counts[key] = (store[key] || []).length;
  }
  res.json({ service: 'StayFlow Hotel, Resort & Banquet PMS + CRM', counts });
});

for (const moduleKey of VALID_MODULES) {
  app.get(`/api/${moduleKey}`, (_req, res) => {
    const store = loadStore();
    res.json(store[moduleKey] || []);
  });

  app.post(`/api/${moduleKey}`, (req, res) => {
    const store = loadStore();
    const list = store[moduleKey] || [];
    const nextId = list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
    const record = { id: nextId, ...req.body, createdAt: new Date().toISOString() };
    store[moduleKey] = [record, ...list];
    saveStore(store);
    res.status(201).json(record);
  });

  app.delete(`/api/${moduleKey}/:id`, (req, res) => {
    const store = loadStore();
    const id = Number(req.params.id);
    const before = (store[moduleKey] || []).length;
    store[moduleKey] = (store[moduleKey] || []).filter((item) => Number(item.id) !== id);
    if (store[moduleKey].length === before) {
      return res.status(404).json({ error: 'Record not found' });
    }
    saveStore(store);
    return res.status(204).send();
  });
}

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`StayFlow Hotel, Resort & Banquet PMS + CRM API running on http://localhost:${PORT}`);
  });
}

export default app;
