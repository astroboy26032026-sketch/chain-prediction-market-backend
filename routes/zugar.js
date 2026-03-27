// Zugar routes: Prediction Markets, Points, Rewards, Referral, Events, Auth, Leaderboard
const { Router } = require('express');
const router = Router();

// ─── Mock Data ───
const MARKETS = [
  { id: 'mkt_btc_100k', address: 'BtC100kPrEdIcTiOnMaRkEtAdDrEsS1234567890aB', question: 'Will BTC reach $100K by end of 2026?', category: 'crypto', outcomeA: 'Yes', outcomeB: 'No', outcomeAPercent: 63, outcomeBPercent: 37, liquidity: 12500, volume24h: 4800, status: 'live', image: '/chats/noimg.svg', expiresAt: '2026-12-31T23:59:59Z', createdAt: '2026-01-15T00:00:00Z' },
  { id: 'mkt_nba_finals', address: 'NbAfInAlSmArKeT2026pReDiCtIoNaDdReSs567890', question: 'NBA Finals 2026 - Will Lakers win?', category: 'sports', outcomeA: 'Lakers', outcomeB: 'Celtics', outcomeAPercent: 45, outcomeBPercent: 55, liquidity: 8200, volume24h: 3100, status: 'live', image: '/chats/noimg.svg', expiresAt: '2026-06-30T00:00:00Z', createdAt: '2026-02-01T00:00:00Z' },
  { id: 'mkt_trump_2028', address: 'TrUmP2028eLeCtiOnMaRkEtPrEdIcTiOnAdDrEsS12', question: 'Will Trump run for President in 2028?', category: 'trump', outcomeA: 'Yes', outcomeB: 'No', outcomeAPercent: 72, outcomeBPercent: 28, liquidity: 15000, volume24h: 6200, status: 'live', image: '/chats/noimg.svg', expiresAt: '2028-11-07T00:00:00Z', createdAt: '2026-01-20T00:00:00Z' },
];

const LEADERBOARD = Array.from({ length: 10 }, (_, i) => ({
  rank: i + 1,
  user: `user${Math.random().toString(36).slice(2, 8)}`,
  avatar: ['🦊','🐱','🐻','🐸','🦁','🐯','🐨','🐼','🐵','🦄'][i],
  points: Math.floor(9000 - i * 500 + Math.random() * 200),
}));

const EVENTS = [
  { id: 'evt_quest', title: 'Candy Quest', subtitle: 'Complete daily sweet missions!', icon: '🍭', badge: 'LIVE', status: 'live', startDate: '2026-03-01', endDate: '2026-06-30', participants: 12480, tags: ['Daily', 'Missions'] },
  { id: 'evt_trading', title: 'Sugar Rush Showdown', subtitle: 'Top traders share 500 SOL!', icon: '🍬', badge: 'HOT', status: 'live', startDate: '2026-03-15', endDate: '2026-04-30', participants: 3210, tags: ['Trading', 'SOL'] },
  { id: 'evt_mystery', title: 'Candy Box Festival', subtitle: 'Unwrap candy for sweet prizes!', icon: '🎀', badge: 'SOON', status: 'upcoming', startDate: '2026-04-20', endDate: '2026-06-20', participants: 0, tags: ['Candy', 'Rewards'] },
];

const MYSTERY_BOXES = [
  { id: 'common', name: 'Candy Drop', cost: 1, emoji: '🍬', prizes: ['0.01 SOL', '0.05 SOL', '5 Points', '10 Points'] },
  { id: 'rare', name: 'Sweet Surprise', cost: 3, emoji: '🍭', prizes: ['0.1 SOL', '0.5 SOL', '25 Points', '50 Points'] },
  { id: 'epic', name: 'Sugar Rush', cost: 5, emoji: '🍩', prizes: ['0.5 SOL', '1 SOL', '100 Points', '250 Points'] },
  { id: 'legendary', name: 'Golden Lollipop', cost: 10, emoji: '🎀', prizes: ['1 SOL', '5 SOL', '10 SOL', '500 Points'] },
];

// ─── Markets ───
router.get('/markets', (req, res) => {
  const { category, limit = 10, offset = 0, search } = req.query;
  let filtered = MARKETS;
  if (category && category !== 'trending') filtered = filtered.filter(m => m.category === category);
  if (search) filtered = filtered.filter(m => m.question.toLowerCase().includes(search.toLowerCase()));
  res.json({ markets: filtered.slice(+offset, +offset + +limit), total: filtered.length });
});

router.get('/markets/:address', (req, res) => {
  const market = MARKETS.find(m => m.address === req.params.address);
  if (!market) return res.status(404).json({ error: 'Market not found' });
  res.json({ ...market, chartData: generateChart(market.outcomeAPercent) });
});

router.get('/markets/:address/orderbook', (req, res) => {
  const base = 0.63;
  const buyOrders = Array.from({ length: 6 }, (_, i) => ({ price: +(base - (i+1)*0.015).toFixed(3), shares: Math.floor(100 + Math.random()*500), side: 'buy' }));
  const sellOrders = Array.from({ length: 6 }, (_, i) => ({ price: +(base + (i+1)*0.015).toFixed(3), shares: Math.floor(100 + Math.random()*500), side: 'sell' }));
  res.json({ buyOrders, sellOrders, spread: +(sellOrders[0].price - buyOrders[0].price).toFixed(3) });
});

router.get('/markets/:address/chart', (req, res) => {
  res.json({ data: generateChart(63) });
});

router.get('/markets/:address/related', (req, res) => {
  const count = +(req.query.count || 5);
  const related = MARKETS.filter(m => m.address !== req.params.address).slice(0, count);
  res.json({ markets: related });
});

// ─── Points ───
router.get('/points/overview', (req, res) => {
  res.json({ points: 1250, tickets: 12, tier: 2, tierLabel: 'Moon', nextTierPoints: 2000 });
});

router.get('/points/leaderboard', (req, res) => {
  const page = +(req.query.page || 1);
  res.json({ entries: LEADERBOARD, page, totalPages: 20 });
});

router.get('/points/countdown', (req, res) => {
  res.json({ days: 4, hours: 13, minutes: 37 });
});

// ─── Rewards ───
router.get('/rewards/info', (req, res) => {
  res.json({ tickets: 12, points: 1250, claimableSol: 0.85 });
});

router.get('/rewards/boxes', (req, res) => {
  res.json({ boxes: MYSTERY_BOXES });
});

router.post('/rewards/open-box', (req, res) => {
  const { boxId } = req.body;
  const box = MYSTERY_BOXES.find(b => b.id === boxId);
  if (!box) return res.status(400).json({ error: 'Invalid box type' });
  const prize = box.prizes[Math.floor(Math.random() * box.prizes.length)];
  res.json({ boxId, boxName: box.name, prize, isSol: prize.includes('SOL') });
});

router.post('/rewards/claim', (req, res) => {
  res.json({ success: true, claimedSol: 0.85, message: 'SOL claimed successfully' });
});

router.get('/rewards/recent-opens', (req, res) => {
  const opens = [
    { user: '7xKp...3mRd', box: 'Golden Lollipop', prize: '5 SOL', time: '2 min ago' },
    { user: '9bFn...8xLq', box: 'Sugar Rush', prize: '0.5 SOL', time: '5 min ago' },
    { user: '3cTv...2pWs', box: 'Sweet Surprise', prize: '50 Points', time: '8 min ago' },
    { user: '5dHm...7nKr', box: 'Candy Drop', prize: '0.05 SOL', time: '12 min ago' },
  ];
  res.json({ opens: opens.slice(0, +(req.query.limit || 10)) });
});

// ─── Referral ───
router.get('/referral/stats', (req, res) => {
  res.json({ totalReferrals: 7, totalVolume: 115070, unclaimedRewards: 4.16 });
});

router.get('/referral/list', (req, res) => {
  const referrals = [
    { date: '2026-03-20', wallet: '7xKp...3mRd', volume: 12450, reward: 0.45 },
    { date: '2026-03-18', wallet: '9bFn...8xLq', volume: 8320, reward: 0.30 },
    { date: '2026-03-15', wallet: '3cTv...2pWs', volume: 25100, reward: 0.91 },
    { date: '2026-03-12', wallet: '5dHm...7nKr', volume: 5600, reward: 0.20 },
    { date: '2026-03-10', wallet: '1eJx...4yBt', volume: 18900, reward: 0.68 },
  ];
  res.json({ referrals });
});

router.post('/referral/create-link', (req, res) => {
  const { linkName } = req.body;
  res.json({ link: `https://zugar.app/join/@${linkName || 'default'}`, success: true });
});

router.post('/referral/claim', (req, res) => {
  res.json({ success: true, claimedSol: 4.16 });
});

// ─── Events ───
router.get('/events', (req, res) => {
  const { status } = req.query;
  let filtered = EVENTS;
  if (status && status !== 'all') filtered = filtered.filter(e => e.status === status);
  res.json({ events: filtered });
});

router.get('/events/:id', (req, res) => {
  const event = EVENTS.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});

// ─── Auth ───
router.post('/auth/wallet/challenge', (req, res) => {
  const nonce = Math.random().toString(36).slice(2);
  res.json({ nonce, message: `Sign this message to authenticate: ${nonce}` });
});

router.post('/auth/wallet/login', (req, res) => {
  const { walletAddress } = req.body;
  res.json({
    token: 'mock_jwt_' + Date.now(),
    user: { walletAddress, createdAt: new Date().toISOString() },
  });
});

router.get('/auth/me', (req, res) => {
  res.json({ walletAddress: '7xKp...mock', authenticated: true });
});

router.post('/auth/refresh', (req, res) => {
  res.json({ token: 'mock_jwt_refreshed_' + Date.now() });
});

router.post('/auth/logout', (req, res) => {
  res.json({ success: true });
});

// ─── Leaderboard ───
router.get('/leaderboard/top', (req, res) => {
  const items = Array.from({ length: 10 }, (_, i) => ({
    rank: i + 1,
    address: `${Math.random().toString(36).slice(2, 6)}...${Math.random().toString(36).slice(2, 6)}`,
    name: `Token${i + 1}`,
    value: Math.floor(Math.random() * 100000),
  }));
  res.json({ items });
});

// ─── Helper ───
function generateChart(basePct, points = 48) {
  const data = [];
  let cur = basePct;
  const now = Date.now();
  for (let i = 0; i < points; i++) {
    cur += (Math.random() - 0.48) * 3;
    cur = Math.max(5, Math.min(95, cur));
    data.push({ timestamp: new Date(now - (points - i) * 3600000).toISOString(), price: cur / 100 });
  }
  return data;
}

module.exports = { zugarRoutes: router };
