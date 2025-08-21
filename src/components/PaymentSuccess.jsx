import React from 'react';
import { useNavigate } from 'react-router-dom';
import Nav from './Nav.jsx';
import Footer from './Footer.jsx';
import './PaymentSuccess.css';

const PaymentSuccessful = () => {
  const navigate = useNavigate();

  const handleReturnToHomepage = () => {
    navigate('/');
  };

  return (
    <>
      <Nav />
      <div className="payment-successful-container">
        <div className="payment-successful-card">
          <div className="success-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-8.62" />
              <polyline points="22 4 12 14 9 11" />
            </svg>
          </div>
          <h2 className="payment-successful-heading">Payment Successful</h2>
          <p className="payment-successful-text">Thank you for ordering.</p>
          <p className="payment-successful-text">Your payment is successfully completed.</p>
          <button className="return-button" onClick={handleReturnToHomepage}>
            Return to Homepage
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PaymentSuccessful;