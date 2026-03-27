const { Router } = require('express');
const { LEADERBOARD } = require('../data/mockData');
const router = Router();

router.get('/overview', (req, res) => {
  res.json({ points: 1250, tickets: 12, tier: 2, tierLabel: 'Moon', nextTierPoints: 2000 });
});

router.get('/leaderboard', (req, res) => {
  const page = +(req.query.page || 1);
  res.json({ entries: LEADERBOARD, page, totalPages: 20 });
});

router.get('/countdown', (req, res) => {
  res.json({ days: 4, hours: 13, minutes: 37 });
});

module.exports = router;
