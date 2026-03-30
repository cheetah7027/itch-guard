import React from 'react';
import { Link } from 'react-router-dom';
import ItchGuardLogo from '../assets/itchguard.svg';
import '../index.css';

const TopNav = () => {
  return (
    <nav className="top-nav">
      <div className="nav-logo" style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/">
          <img src={ItchGuardLogo} alt="ItchGuard Logo" style={{ height: '28px', maxWidth: '200px' }} />
        </Link>
      </div>
      <div className="nav-links">
        <a href="#">Products</a>
        <a href="#">Solutions</a>
        <a href="#">Pricing</a>
        <a href="#">Developers</a>
        <a href="#">Resources</a>
      </div>
    </nav>
  );
};

export default TopNav;
