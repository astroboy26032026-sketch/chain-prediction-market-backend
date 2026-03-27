const { Router } = require('express');
const router = Router();

router.use('/auth', require('./auth'));
router.use('/markets', require('./markets'));
router.use('/points', require('./points'));
router.use('/rewards', require('./rewards'));
router.use('/referral', require('./referral'));
router.use('/events', require('./events'));
router.use('/leaderboard', require('./leaderboard'));

module.exports = router;
