import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import '../App.css';
import './Nutrition.css';

const Nutrition = ({ userId }) => {
  const { t } = useTranslation();
  const [selectedDay, setSelectedDay] = useState(1);
  const [nutrition, setNutrition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [waterIntake, setWaterIntake] = useState(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetchNutritionPlan();
  }, [selectedDay, userId]);

  const fetchNutritionPlan = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:5000/api/nutrition/plan?userId=${userId}&day=${selectedDay}`
      );
      setNutrition(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load nutrition plan');
      setLoading(false);
    }
  };

  const handleSaveNutrition = async () => {
    try {
      await axios.post('http://localhost:5000/api/nutrition/log-meal', {
        userId,
        day: selectedDay,
        meals: nutrition.meals,
        waterIntake,
        notes
      });
      alert(t('nutritionSaved'));
    } catch (err) {
      alert('Failed to save nutrition log');
    }
  };

  if (loading) return <div className="container"><div className="card">Loading...</div></div>;
  if (error) return <div className="container"><div className="card alert alert-error">{error}</div></div>;
  if (!nutrition) return <div className="container"><div className="card">No nutrition data</div></div>;

  return (
    <div className="container">
      <div className="card">
        <h1>🥗 {t('nutritionPlan')}</h1>
        
        <div className="day-selector">
          <label>{t('selectDay')}:</label>
          <select value={selectedDay} onChange={(e) => setSelectedDay(parseInt(e.target.value))}>
            {[1, 2].map(day => (
              <option key={day} value={day}>{t('day')} {day}</option>
            ))}
          </select>
        </div>

        <div className="nutrition-summary">
          <h2>{t('dailyTargets')}:</h2>
          <div className="nutrition-grid">
            <div className="nutrition-card">
              <strong>Calories</strong>
              <p>{nutrition.totals.calories} kcal</p>
            </div>
            <div className="nutrition-card">
              <strong>Protein</strong>
              <p>{nutrition.totals.protein}g</p>
            </div>
            <div className="nutrition-card">
              <strong>Carbs</strong>
              <p>{nutrition.totals.carbs}g</p>
            </div>
            <div className="nutrition-card">
              <strong>Fat</strong>
              <p>{nutrition.totals.fat}g</p>
            </div>
          </div>
        </div>

        <div className="meals-section">
          <h2>{t('meals')}:</h2>
          {nutrition.meals.map((meal, idx) => (
            <div key={idx} className="meal-card">
              <div className="meal-header">
                <h3>{meal.name}</h3>
                <span className="meal-time">⏰ {meal.time}</span>
              </div>
              <p className="meal-description">{meal.description}</p>
              <div className="meal-macros">
                <span>🔥 {meal.calories} kcal</span>
                <span>💪 {meal.protein}g Protein</span>
                <span>🌾 {meal.carbs}g Carbs</span>
                <span>🧈 {meal.fat}g Fat</span>
              </div>
            </div>
          ))}
        </div>

        <div className="water-section">
          <h2>💧 {t('waterIntake')}:</h2>
          <p>{t('recommendedWater')}: {nutrition.waterIntake}L/day</p>
          <div className="form-group">
            <label>{t('currentWaterIntake')} (L):</label>
            <input 
              type="number" 
              min="0" 
              step="0.5"
              value={waterIntake}
              onChange={(e) => setWaterIntake(parseFloat(e.target.value))}
            />
          </div>
        </div>

        <div className="notes-section">
          <h2>📝 {t('notes')}:</h2>
          <textarea 
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t('notesPlaceholder')}
            rows="4"
          />
        </div>

        <button 
          className="button button-success" 
          onClick={handleSaveNutrition}
          style={{ width: '100%', marginTop: '20px', padding: '15px' }}
        >
          {t('saveNutritionLog')}
        </button>
      </div>
    </div>
  );
};

export default Nutrition;
