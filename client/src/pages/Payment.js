import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css';

const Payment = ({ userId }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    fetchPhoneNumber();
  }, []);

  const fetchPhoneNumber = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/payments/phone');
      setPhoneNumber(response.data.phoneNumber);
    } catch (err) {
      console.log('Error fetching phone number');
    }
  };

  const handlePayment = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/payments/create-order', {
        userId,
        amount: 99
      });

      // Redirect to PayPal
      window.location.href = `https://www.sandbox.paypal.com/checkoutnow?token=${response.data.orderId}`;
    } catch (err) {
      setError('Failed to create payment order');
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '500px', margin: '50px auto' }}>
        <h2 className="text-center">{t('payment')}</h2>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <div className="alert alert-info">
          <h3>{t('subscribe')}</h3>
          <p>{t('price')}</p>
          <ul>
            <li>תוכנית אימונים לחודש אחד</li>
            <li>2 שבועות של תרגילי קלישטניקס</li>
            <li>עקיבה אחרי התקדמות</li>
            <li>7 ימי אימון + ימי חופשי</li>
            <li>✨ תוכנית תזונה יומית</li>
          </ul>
        </div>

        <button 
          className="button button-success" 
          onClick={handlePayment}
          disabled={loading}
          style={{ width: '100%', padding: '15px', fontSize: '18px' }}
        >
          {loading ? 'Processing...' : t('payWithPayPal')}
        </button>

        <div className="alert alert-info" style={{ marginTop: '20px', textAlign: 'center' }}>
          <h4>💬 {t('paymentInfo')}</h4>
          <p>
            <strong>📞 {phoneNumber}</strong>
          </p>
          <small>שלח SMS או התקשר לתשלום מהיר</small>
        </div>

        <button 
          className="button button-secondary" 
          onClick={() => navigate('/program')}
          style={{ width: '100%', padding: '10px', marginTop: '10px' }}
          disabled={loading}
        >
          {t('back')}
        </button>
      </div>
    </div>
  );
};

export default Payment;
