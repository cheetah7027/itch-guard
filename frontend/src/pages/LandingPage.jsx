import React from 'react';
import { useNavigate } from 'react-router-dom';
import ItchGuardLogo from '../assets/itchguard.svg';
import '../index.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Background Decorative Scattered Text matching the mockup */}
      <div className="bg-decor note-1">WHY CAN'T FIRST TIME CAR BUYERS VERIFY HISTORIES?</div>
      <div className="bg-decor note-2">WHY IS MOVING HOMES SO EXPENSIVE?</div>
      <div className="bg-decor note-3">WHY ARE GROUP TRIPS SO HARD TO PLAN?</div>
      <div className="bg-decor note-4" style={{ borderRadius: '50%', padding: '4rem 2rem', borderStyle: 'solid', textAlign: 'center' }}>
        WHY IS GETTING A PERSONAL TRAINER SO EXPENSIVE
      </div>
      <div className="bg-decor note-5">WHY ARE THERAPISTS ALWAYS UNAVAILABLE?</div>
      <div className="bg-decor note-6">SUPER EXPENSIVE?</div>

      <div className="landing-content">
        <p className="landing-subtitle">INDIA'S WISHLIST FOR FOUNDERS TO SOLVE</p>

        <img src={ItchGuardLogo} alt="Itch Guard" className="main-logo-hero" />

        <div className="landing-actions">
          <button className="landing-btn btn-blue" onClick={() => navigate('/top-problems')}>
            Show Me Top Problems
          </button>
          <button className="landing-btn btn-outline" onClick={() => navigate('/top-problems')}>
            Nah, Show Me Everything
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
