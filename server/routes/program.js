const express = require('express');
const router = express.Router();
const User = require('../models/User');

const calisthenicsProgram = {
  he: {
    week1: [
      { day: 1, exercises: ['פוש-אפס: 3x5', 'סקוואטים: 3x5', 'שרוגים: 3x8'] },
      { day: 2, exercises: ['משיכות: 3x5', 'אחיסות: 3x8', 'סיבוב זרועות: 3x10'] },
      { day: 3, exercises: ['יום חופשי'] },
      { day: 4, exercises: ['פוש-אפס: 3x6', 'סקוואטים: 3x6', 'דיפס: 3x5'] },
      { day: 5, exercises: ['משיכות: 3x6', 'פלאנק: 3x30 שניות', 'ספרינט: 4x30 שניות'] }
    ],
    week2: [
      { day: 1, exercises: ['פוש-אפס: 3x7', 'סקוואטים: 3x7', 'שרוגים: 3x10'] },
      { day: 2, exercises: ['משיכות: 3x7', 'אחיסות: 3x10', 'סיבוב זרועות: 3x12'] },
      { day: 3, exercises: ['יום חופשי'] },
      { day: 4, exercises: ['פוש-אפס: 3x8', 'סקוואטים: 3x8', 'דיפס: 3x7'] },
      { day: 5, exercises: ['משיכות: 3x8', 'פלאנק: 3x45 שניות', 'ספרינט: 5x30 שניות'] }
    ]
  },
  en: {
    week1: [
      { day: 1, exercises: ['Push-ups: 3x5', 'Squats: 3x5', 'Shoulder Taps: 3x8'] },
      { day: 2, exercises: ['Pull-ups: 3x5', 'Lunges: 3x8', 'Arm Circles: 3x10'] },
      { day: 3, exercises: ['Rest Day'] },
      { day: 4, exercises: ['Push-ups: 3x6', 'Squats: 3x6', 'Dips: 3x5'] },
      { day: 5, exercises: ['Pull-ups: 3x6', 'Plank: 3x30 sec', 'Sprint: 4x30 sec'] }
    ],
    week2: [
      { day: 1, exercises: ['Push-ups: 3x7', 'Squats: 3x7', 'Shoulder Taps: 3x10'] },
      { day: 2, exercises: ['Pull-ups: 3x7', 'Lunges: 3x10', 'Arm Circles: 3x12'] },
      { day: 3, exercises: ['Rest Day'] },
      { day: 4, exercises: ['Push-ups: 3x8', 'Squats: 3x8', 'Dips: 3x7'] },
      { day: 5, exercises: ['Pull-ups: 3x8', 'Plank: 3x45 sec', 'Sprint: 5x30 sec'] }
    ]
  }
};

router.get('/current', async (req, res) => {
  try {
    const userId = req.query.userId;
    const user = await User.findById(userId);
    
    if (!user || user.subscription.status !== 'active') {
      return res.status(401).json({ message: 'No active subscription' });
    }
    
    const lang = user.language || 'he';
    const program = calisthenicsProgram[lang];
    
    res.json({
      program,
      progress: user.progressData,
      subscriptionEnd: user.subscription.endDate
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/log-workout', async (req, res) => {
  try {
    const { userId } = req.body;
    const user = await User.findById(userId);
    
    user.progressData.completedWorkouts.push(new Date());
    await user.save();
    
    res.json({ success: true, progress: user.progressData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
