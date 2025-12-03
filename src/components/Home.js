import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1 className="hero-title">Welcome to Trade Analysis Tool</h1>
        <p className="hero-subtitle">
          Upload candlestick graphs and get AI-powered trading insights
        </p>
        <div className="hero-actions">
          <Link to="/upload" className="btn btn-primary">
            Upload Image
          </Link>
          <Link to="/list" className="btn btn-secondary">
            View Reports
          </Link>
        </div>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Image Analysis</h3>
          <p>Upload candlestick charts and get detailed analysis</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✏️</div>
          <h3>Editable Reports</h3>
          <p>Edit and customize your analysis reports</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💾</div>
          <h3>Export Reports</h3>
          <p>Save your reports for future reference</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

