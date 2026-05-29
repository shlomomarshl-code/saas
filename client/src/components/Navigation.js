import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import './Navigation.css';

const Navigation = ({ onLogout, onLanguageChange, currentLanguage }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          💪 {t('welcome')}
        </Link>
        
        <ul className="nav-menu">
          <li><Link to="/program" className="nav-link">{t('myProgram')}</Link></li>
          <li><Link to="/nutrition" className="nav-link">🥗 {t('nutritionPlan')}</Link></li>
          <li><Link to="/profile" className="nav-link">{t('userProfile')}</Link></li>
        </ul>

        <div className="nav-right">
          <div className="language-switcher">
            <button 
              onClick={() => onLanguageChange('he')}
              className={currentLanguage === 'he' ? 'active' : ''}
            >
              עברית
            </button>
            <button 
              onClick={() => onLanguageChange('en')}
              className={currentLanguage === 'en' ? 'active' : ''}
            >
              English
            </button>
          </div>
          <button className="nav-logout" onClick={handleLogout}>
            {t('logout')}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
