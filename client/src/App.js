import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './App.css';
import Register from './pages/Register';
import Login from './pages/Login';
import Program from './pages/Program';
import Payment from './pages/Payment';
import Nutrition from './pages/Nutrition';
import Profile from './pages/Profile';
import Navigation from './components/Navigation';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState(null);
  const { i18n } = useTranslation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUserId = localStorage.getItem('userId');
    if (token && storedUserId) {
      setIsAuthenticated(true);
      setUserId(storedUserId);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    setIsAuthenticated(false);
    setUserId(null);
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return (
    <Router>
      <div className={`app ${i18n.language === 'he' ? 'rtl' : 'ltr'}`}>
        {isAuthenticated && (
          <Navigation 
            onLogout={handleLogout} 
            onLanguageChange={handleLanguageChange}
            currentLanguage={i18n.language}
          />
        )}
        <Routes>
          <Route 
            path="/register" 
            element={
              isAuthenticated ? (
                <Navigate to="/program" />
              ) : (
                <Register 
                  setIsAuthenticated={setIsAuthenticated}
                  setUserId={setUserId}
                  onLanguageChange={handleLanguageChange}
                />
              )
            } 
          />
          <Route 
            path="/login" 
            element={
              isAuthenticated ? (
                <Navigate to="/program" />
              ) : (
                <Login 
                  setIsAuthenticated={setIsAuthenticated}
                  setUserId={setUserId}
                  onLanguageChange={handleLanguageChange}
                />
              )
            } 
          />
          <Route 
            path="/program" 
            element={isAuthenticated ? <Program userId={userId} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/nutrition" 
            element={isAuthenticated ? <Nutrition userId={userId} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/payment" 
            element={isAuthenticated ? <Payment userId={userId} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/profile" 
            element={isAuthenticated ? <Profile userId={userId} /> : <Navigate to="/login" />} 
          />
          <Route path="/" element={<Navigate to={isAuthenticated ? "/program" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
