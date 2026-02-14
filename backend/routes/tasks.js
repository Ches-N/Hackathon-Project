import express from 'express';
import { store } from '../data/store.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.getTasks());
});

router.post('/', (req, res) => {
  const task = store.addTask(req.body);
  res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const task = store.updateTask(req.params.id, req.body);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

router.delete('/:id', (req, res) => {
  store.deleteTask(req.params.id);
  res.status(204).send();
});

export default router;
