import express from 'express';
import { store } from '../data/store.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.getEvents());
});

router.post('/', (req, res) => {
  const event = store.addEvent(req.body);
  res.status(201).json(event);
});

router.put('/:id', (req, res) => {
  const event = store.updateEvent(req.params.id, req.body);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});

router.delete('/:id', (req, res) => {
  store.deleteEvent(req.params.id);
  res.status(204).send();
});

export default router;
