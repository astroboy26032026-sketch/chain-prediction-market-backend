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

module.exports = { MARKETS, LEADERBOARD, EVENTS, MYSTERY_BOXES, generateChart };
