
import React from 'react';
import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';

export default function Navbar() {
  return (
    <header className="top-header">
      <div className="brand-area">
        <Link to="/" className="brand">
          <span className="brand-icon">🌿</span>
          <span className="brand-text">
            Plant Care AI
            <small>SMART FARMING ASSISTANT</small>
          </span>
        </Link>

        <Link to="/guide" className="user-guide-btn">
          📖 User Guide
        </Link>
      </div>

      <nav className="top-navigation">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/detection" className="nav-link">Detection</Link>
        <Link to="/weather" className="nav-link">Weather</Link>
        <Link to="/assistant" className="nav-link">Assistant</Link>
        <Link to="/about" className="nav-link">About</Link>
      </nav>

      <div className="header-actions">
        <LanguageSelector />
      </div>
    </header>
  );
}
