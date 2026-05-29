const mongoose = require('mongoose');

const nutritionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  day: {
    type: Number,
    required: true
  },
  meals: [
    {
      name: String,
      time: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
      description: String
    }
  ],
  waterIntake: {
    type: Number,
    default: 0
  },
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Nutrition', nutritionSchema);
