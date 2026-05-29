import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css';

const Profile = ({ userId }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/users/profile?userId=${userId}`);
      setProfile(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load profile');
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><div className="card">Loading...</div></div>;
  if (error) return <div className="container"><div className="card alert alert-error">{error}</div></div>;
  if (!profile) return <div className="container"><div className="card">No profile data</div></div>;

  return (
    <div className="container">
      <div className="card">
        <h1>{t('userProfile')}</h1>
        
        <div style={{ marginBottom: '20px' }}>
          <h3>שם: {profile.name}</h3>
          <p>אימייל: {profile.email}</p>
        </div>

        <div className="card">
          <h3>{t('subscription')}</h3>
          <p>{t('subscriptionStatus')}: <strong>{profile.subscription.status}</strong></p>
          {profile.subscription.startDate && (
            <>
              <p>{t('startDate')}: {new Date(profile.subscription.startDate).toLocaleDateString()}</p>
              <p>{t('endDate')}: {new Date(profile.subscription.endDate).toLocaleDateString()}</p>
            </>
          )}
        </div>

        <div className="card">
          <h3>{t('progress')}</h3>
          <p>{t('completedWorkouts')}: {profile.progressData.completedWorkouts.length}</p>
        </div>

        <button 
          className="button" 
          onClick={() => navigate('/program')}
          style={{ width: '100%', marginTop: '20px' }}
        >
          {t('back')}
        </button>
      </div>
    </div>
  );
};

export default Profile;
