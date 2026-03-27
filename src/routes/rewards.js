const { Router } = require('express');
const { MYSTERY_BOXES } = require('../data/mockData');
const router = Router();

router.get('/info', (req, res) => {
  res.json({ tickets: 12, points: 1250, claimableSol: 0.85 });
});

router.get('/boxes', (req, res) => {
  res.json({ boxes: MYSTERY_BOXES });
});

router.post('/open-box', (req, res) => {
  const { boxId } = req.body;
  const box = MYSTERY_BOXES.find(b => b.id === boxId);
  if (!box) return res.status(400).json({ error: 'Invalid box type' });
  const prize = box.prizes[Math.floor(Math.random() * box.prizes.length)];
  res.json({ boxId, boxName: box.name, prize, isSol: prize.includes('SOL') });
});

router.post('/claim', (req, res) => {
  res.json({ success: true, claimedSol: 0.85, message: 'SOL claimed successfully' });
});

router.get('/recent-opens', (req, res) => {
  const opens = [
    { user: '7xKp...3mRd', box: 'Golden Lollipop', prize: '5 SOL', time: '2 min ago' },
    { user: '9bFn...8xLq', box: 'Sugar Rush', prize: '0.5 SOL', time: '5 min ago' },
    { user: '3cTv...2pWs', box: 'Sweet Surprise', prize: '50 Points', time: '8 min ago' },
    { user: '5dHm...7nKr', box: 'Candy Drop', prize: '0.05 SOL', time: '12 min ago' },
  ];
  res.json({ opens: opens.slice(0, +(req.query.limit || 10)) });
});

module.exports = router;
