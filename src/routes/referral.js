const { Router } = require('express');
const router = Router();

router.get('/stats', (req, res) => {
  res.json({ totalReferrals: 7, totalVolume: 115070, unclaimedRewards: 4.16 });
});

router.get('/list', (req, res) => {
  const referrals = [
    { date: '2026-03-20', wallet: '7xKp...3mRd', volume: 12450, reward: 0.45 },
    { date: '2026-03-18', wallet: '9bFn...8xLq', volume: 8320, reward: 0.30 },
    { date: '2026-03-15', wallet: '3cTv...2pWs', volume: 25100, reward: 0.91 },
    { date: '2026-03-12', wallet: '5dHm...7nKr', volume: 5600, reward: 0.20 },
    { date: '2026-03-10', wallet: '1eJx...4yBt', volume: 18900, reward: 0.68 },
  ];
  res.json({ referrals });
});

router.post('/create-link', (req, res) => {
  const { linkName } = req.body;
  res.json({ link: `https://zugar.app/join/@${linkName || 'default'}`, success: true });
});

router.post('/claim', (req, res) => {
  res.json({ success: true, claimedSol: 4.16 });
});

module.exports = router;
