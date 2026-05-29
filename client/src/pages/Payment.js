import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../App.css';
import './Payment.css';

const Payment = ({ userId }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [pricing, setPricing] = useState(null);

  useEffect(() => {
    fetchPhoneNumber();
    fetchPricing();
  }, []);

  const fetchPhoneNumber = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/payments/phone');
      setPhoneNumber(response.data.phoneNumber);
    } catch (err) {
      console.log('Error fetching phone number');
    }
  };

  const fetchPricing = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/payments/pricing');
      setPricing(response.data);
    } catch (err) {
      console.log('Error fetching pricing');
    }
  };

  const handlePayment = async () => {
    if (!agreedToTerms) {
      setError(t('agreeToTerms'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/payments/create-order', {
        userId
      });

      // Redirect to PayPal
      window.location.href = `https://www.sandbox.paypal.com/checkoutnow?token=${response.data.orderId}`;
    } catch (err) {
      setError('Failed to create payment order');
      setLoading(false);
    }
  };

  if (!pricing) {
    return <div className="container"><div className="card">Loading...</div></div>;
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '50px auto' }}>
        <h2 className="text-center">💳 {t('payment')}</h2>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <div className="pricing-card">
          <div className="price-header">
            <h3>🏋️ {t('subscribe')}</h3>
            <div className="price-display">
              <span className="price-amount">{pricing.monthlyPrice}</span>
              <span className="price-currency">{pricing.currency}</span>
              <span className="price-period">/ {t('month')}</span>
            </div>
          </div>

          <div className="features-list">
            <h4>✨ {t('includes')}:</h4>
            <ul>
              {pricing.features.map((feature, idx) => (
                <li key={idx}>✓ {feature}</li>
              ))}
            </ul>
          </div>

          <div className="alert alert-info">
            <h4>ℹ️ {t('billingInfo')}:</h4>
            <ul>
              <li>📅 {t('recurringBilling')}: {pricing.billingCycle}</li>
              <li>🚫 {t('noRefunds')}: {pricing.terms.noRefunds}</li>
              <li>❌ {t('cancellationPolicy')}: {pricing.terms.cancellation}</li>
            </ul>
          </div>

          <div className="terms-checkbox">
            <label>
              <input 
                type="checkbox" 
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <span>
                {t('iAgree')} <strong>{t('noRefundPolicy')}</strong>. {t('thisSubscriptionIsNonRefundable')}.
              </span>
            </label>
          </div>

          <button 
            className="button button-success" 
            onClick={handlePayment}
            disabled={loading || !agreedToTerms}
            style={{ width: '100%', padding: '15px', fontSize: '18px', marginBottom: '10px' }}
          >
            {loading ? 'Processing...' : `${t('payWithPayPal')} - ${pricing.monthlyPrice} ${pricing.currency}`}
          </button>

          <div className="alert alert-info" style={{ marginTop: '20px', textAlign: 'center' }}>
            <h4>📞 {t('alternativePayment')}:</h4>
            <p>{t('paymentInfo')}</p>
            <p>
              <strong>📱 {phoneNumber}</strong>
            </p>
            <small>{t('sendSmsOrWhatsapp')}</small>
          </div>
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
