const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/profile', async (req, res) => {
  try {
    const userId = req.query.userId;
    const user = await User.findById(userId);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/update-language', async (req, res) => {
  try {
    const { userId, language } = req.body;
    const user = await User.findByIdAndUpdate(userId, { language }, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
