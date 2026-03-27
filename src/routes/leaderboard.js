const { Router } = require('express');
const router = Router();

router.get('/top', (req, res) => {
  const items = Array.from({ length: 10 }, (_, i) => ({
    rank: i + 1,
    address: `${Math.random().toString(36).slice(2, 6)}...${Math.random().toString(36).slice(2, 6)}`,
    name: `Token${i + 1}`,
    value: Math.floor(Math.random() * 100000),
  }));
  res.json({ items });
});

module.exports = router;
