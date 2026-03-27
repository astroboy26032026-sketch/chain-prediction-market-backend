const { Router } = require('express');
const router = Router();

router.post('/wallet/challenge', (req, res) => {
  const nonce = Math.random().toString(36).slice(2);
  res.json({ nonce, message: `Sign this message to authenticate: ${nonce}` });
});

router.post('/wallet/login', (req, res) => {
  const { walletAddress } = req.body;
  res.json({
    token: 'mock_jwt_' + Date.now(),
    user: { walletAddress, createdAt: new Date().toISOString() },
  });
});

router.get('/me', (req, res) => {
  res.json({ walletAddress: '7xKp...mock', authenticated: true });
});

router.post('/refresh', (req, res) => {
  res.json({ token: 'mock_jwt_refreshed_' + Date.now() });
});

router.post('/logout', (req, res) => {
  res.json({ success: true });
});

module.exports = router;
