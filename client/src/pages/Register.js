import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css';

const Register = ({ setIsAuthenticated, setUserId, onLanguageChange }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    language: i18n.language
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLanguageChange = (lang) => {
    setFormData(prev => ({
      ...prev,
      language: lang
    }));
    onLanguageChange(lang);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userId', response.data.user._id);
      setIsAuthenticated(true);
      setUserId(response.data.user._id);
      navigate('/payment');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '400px', margin: '50px auto' }}>
        <h2 className="text-center">{t('register')}</h2>
        
        <div className="form-group">
          <label>{t('language')}</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              className="button" 
              onClick={() => handleLanguageChange('he')}
              style={{ flex: 1, backgroundColor: formData.language === 'he' ? '#007bff' : '#ccc' }}
            >
              {t('hebrew')}
            </button>
            <button 
              className="button" 
              onClick={() => handleLanguageChange('en')}
              style={{ flex: 1, backgroundColor: formData.language === 'en' ? '#007bff' : '#ccc' }}
            >
              {t('english')}
            </button>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t('name')}</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label>{t('email')}</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label>{t('password')}</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password}
              onChange={handleChange}
              required 
            />
          </div>
          
          <button 
            type="submit" 
            className="button" 
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? 'Loading...' : t('submit')}
          </button>
        </form>
        
        <p className="text-center mt-20">
          Already have an account? 
          <button 
            onClick={() => navigate('/login')}
            style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
          >
            {t('login')}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
