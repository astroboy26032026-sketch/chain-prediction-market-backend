const { Router } = require('express');
const { EVENTS } = require('../data/mockData');
const router = Router();

router.get('/', (req, res) => {
  const { status } = req.query;
  let filtered = EVENTS;
  if (status && status !== 'all') filtered = filtered.filter(e => e.status === status);
  res.json({ events: filtered });
});

router.get('/:id', (req, res) => {
  const event = EVENTS.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});

module.exports = router;
