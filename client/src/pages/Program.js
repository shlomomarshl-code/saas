import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import '../App.css';

const Program = ({ userId }) => {
  const { t } = useTranslation();
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedWeek, setSelectedWeek] = useState(1);

  useEffect(() => {
    fetchProgram();
  }, [userId]);

  const fetchProgram = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/program/current?userId=${userId}`);
      setProgram(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load program');
      setLoading(false);
    }
  };

  const handleLogWorkout = async () => {
    try {
      await axios.post('http://localhost:5000/api/program/log-workout', { userId });
      fetchProgram();
    } catch (err) {
      alert('Failed to log workout');
    }
  };

  if (loading) return <div className="container"><div className="card">{t('Loading')}...</div></div>;
  if (error) return <div className="container"><div className="card alert alert-error">{error}</div></div>;
  if (!program) return <div className="container"><div className="card">No program data</div></div>;

  const currentWeek = program.program[`week${selectedWeek}`];

  return (
    <div className="container">
      <div className="card">
        <h1>{t('myProgram')}</h1>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px' }}>{t('week')}:</label>
          <select value={selectedWeek} onChange={(e) => setSelectedWeek(parseInt(e.target.value))}>
            <option value={1}>Week 1</option>
            <option value={2}>Week 2</option>
          </select>
        </div>

        {currentWeek && currentWeek.map((dayData) => (
          <div key={dayData.day} className="card" style={{ marginBottom: '15px' }}>
            <h3>{t('day')} {dayData.day}</h3>
            <ul>
              {dayData.exercises.map((exercise, idx) => (
                <li key={idx}>{exercise}</li>
              ))}
            </ul>
            {dayData.exercises[0] !== t('restDay') && (
              <button className="button button-success" onClick={handleLogWorkout}>
                {t('logWorkout')}
              </button>
            )}
          </div>
        ))}

        <div className="card alert alert-info">
          <h3>{t('subscriptionStatus')}:</h3>
          <p>{t('endDate')}: {new Date(program.subscriptionEnd).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Program;
