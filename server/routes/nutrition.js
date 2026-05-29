const express = require('express');
const router = express.Router();
const Nutrition = require('../models/Nutrition');
const User = require('../models/User');

const nutritionProgram = {
  he: {
    day1: [
      {
        name: 'ארוחת בוקר',
        time: '08:00',
        calories: 350,
        protein: 20,
        carbs: 45,
        fat: 10,
        description: '3 ביצים + לחם קמח מלא + עגבניה וחסה'
      },
      {
        name: 'חטיף',
        time: '11:00',
        calories: 150,
        protein: 8,
        carbs: 20,
        fat: 5,
        description: 'אגוז ובננה'
      },
      {
        name: 'ארוחת צהריים',
        time: '13:00',
        calories: 500,
        protein: 40,
        carbs: 50,
        fat: 15,
        description: 'חזה עוף 200g + אורז חום + ירקות'
      },
      {
        name: 'חטיף לפני אימון',
        time: '16:00',
        calories: 200,
        protein: 10,
        carbs: 35,
        fat: 3,
        description: 'יוגורט יווני + גרנולה'
      },
      {
        name: 'ארוחת ערב',
        time: '19:00',
        calories: 450,
        protein: 35,
        carbs: 40,
        fat: 12,
        description: 'דגים 200g + תפוח אדמה + ברוקולי'
      }
    ],
    day2: [
      {
        name: 'ארוחת בוקר',
        time: '08:00',
        calories: 380,
        protein: 25,
        carbs: 48,
        fat: 8,
        description: 'דייסה עם חלב, בננה ודבש'
      },
      {
        name: 'חטיף',
        time: '11:00',
        calories: 120,
        protein: 6,
        carbs: 15,
        fat: 4,
        description: 'תפוח ועוגיות בריאות'
      },
      {
        name: 'ארוחת צהריים',
        time: '13:00',
        calories: 520,
        protein: 38,
        carbs: 55,
        fat: 14,
        description: 'קציצות עוף + אורז + סלט טרי'
      },
      {
        name: 'חטיף לפני אימון',
        time: '16:00',
        calories: 180,
        protein: 8,
        carbs: 32,
        fat: 2,
        description: 'חציבר + גלס מיץ פירות טבעי'
      },
      {
        name: 'ארוחת ערב',
        time: '19:00',
        calories: 420,
        protein: 32,
        carbs: 38,
        fat: 11,
        description: 'טוהו + פסתה אינטגרלית + מרק עגבניות'
      }
    ]
  },
  en: {
    day1: [
      {
        name: 'Breakfast',
        time: '08:00',
        calories: 350,
        protein: 20,
        carbs: 45,
        fat: 10,
        description: '3 Eggs + Whole Wheat Bread + Tomato & Lettuce'
      },
      {
        name: 'Snack',
        time: '11:00',
        calories: 150,
        protein: 8,
        carbs: 20,
        fat: 5,
        description: 'Almonds & Banana'
      },
      {
        name: 'Lunch',
        time: '13:00',
        calories: 500,
        protein: 40,
        carbs: 50,
        fat: 15,
        description: 'Chicken Breast 200g + Brown Rice + Vegetables'
      },
      {
        name: 'Pre-Workout Snack',
        time: '16:00',
        calories: 200,
        protein: 10,
        carbs: 35,
        fat: 3,
        description: 'Greek Yogurt + Granola'
      },
      {
        name: 'Dinner',
        time: '19:00',
        calories: 450,
        protein: 35,
        carbs: 40,
        fat: 12,
        description: 'Fish 200g + Potato + Broccoli'
      }
    ],
    day2: [
      {
        name: 'Breakfast',
        time: '08:00',
        calories: 380,
        protein: 25,
        carbs: 48,
        fat: 8,
        description: 'Oatmeal with Milk, Banana & Honey'
      },
      {
        name: 'Snack',
        time: '11:00',
        calories: 120,
        protein: 6,
        carbs: 15,
        fat: 4,
        description: 'Apple & Healthy Cookies'
      },
      {
        name: 'Lunch',
        time: '13:00',
        calories: 520,
        protein: 38,
        carbs: 55,
        fat: 14,
        description: 'Chicken Cutlets + Rice + Fresh Salad'
      },
      {
        name: 'Pre-Workout Snack',
        time: '16:00',
        calories: 180,
        protein: 8,
        carbs: 32,
        fat: 2,
        description: 'Bagel + Fresh Juice'
      },
      {
        name: 'Dinner',
        time: '19:00',
        calories: 420,
        protein: 32,
        carbs: 38,
        fat: 11,
        description: 'Tofu + Whole Wheat Pasta + Tomato Soup'
      }
    ]
  }
};

router.get('/plan', async (req, res) => {
  try {
    const userId = req.query.userId;
    const day = parseInt(req.query.day) || 1;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const lang = user.language || 'he';
    const dayKey = `day${day}`;
    const plan = nutritionProgram[lang][dayKey];
    
    // Calculate daily totals
    const totals = plan.reduce((acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fat: acc.fat + meal.fat
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
    
    res.json({
      day,
      meals: plan,
      totals,
      waterIntake: 3 // Liters per day recommendation
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/log-meal', async (req, res) => {
  try {
    const { userId, day, meals, waterIntake, notes } = req.body;
    
    let nutrition = await Nutrition.findOne({ userId, day });
    
    if (!nutrition) {
      nutrition = new Nutrition({
        userId,
        day,
        meals,
        waterIntake,
        notes
      });
    } else {
      nutrition.meals = meals;
      nutrition.waterIntake = waterIntake;
      nutrition.notes = notes;
    }
    
    await nutrition.save();
    res.json({ success: true, nutrition });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/nutrition-log', async (req, res) => {
  try {
    const userId = req.query.userId;
    const nutrition = await Nutrition.find({ userId }).sort({ day: 1 });
    res.json(nutrition);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
