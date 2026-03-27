const { Router } = require('express');
const { MARKETS, generateChart } = require('../data/mockData');
const router = Router();

router.get('/', (req, res) => {
  const { category, limit = 10, offset = 0, search } = req.query;
  let filtered = MARKETS;
  if (category && category !== 'trending') filtered = filtered.filter(m => m.category === category);
  if (search) filtered = filtered.filter(m => m.question.toLowerCase().includes(search.toLowerCase()));
  res.json({ markets: filtered.slice(+offset, +offset + +limit), total: filtered.length });
});

router.get('/:address', (req, res) => {
  const market = MARKETS.find(m => m.address === req.params.address);
  if (!market) return res.status(404).json({ error: 'Market not found' });
  res.json({ ...market, chartData: generateChart(market.outcomeAPercent) });
});

router.get('/:address/orderbook', (req, res) => {
  const base = 0.63;
  const buyOrders = Array.from({ length: 6 }, (_, i) => ({ price: +(base - (i+1)*0.015).toFixed(3), shares: Math.floor(100 + Math.random()*500), side: 'buy' }));
  const sellOrders = Array.from({ length: 6 }, (_, i) => ({ price: +(base + (i+1)*0.015).toFixed(3), shares: Math.floor(100 + Math.random()*500), side: 'sell' }));
  res.json({ buyOrders, sellOrders, spread: +(sellOrders[0].price - buyOrders[0].price).toFixed(3) });
});

router.get('/:address/chart', (req, res) => {
  res.json({ data: generateChart(63) });
});

router.get('/:address/related', (req, res) => {
  const count = +(req.query.count || 5);
  const related = MARKETS.filter(m => m.address !== req.params.address).slice(0, count);
  res.json({ markets: related });
});

module.exports = router;
