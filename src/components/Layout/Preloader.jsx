import React, { useEffect, useState } from 'react';
import headerLogo from '../../assets/header_logo.png';

const Preloader = ({ onFinish }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(() => {
        onFinish();
      }, 500); // Wait for fade out animation
    }, 2500); // Display time

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`preloader ${fade ? 'fade-out' : ''}`}>
      <div className="preloader-content">
        <div className="preloader-logo mb-4">
          <img src={headerLogo} alt="Bloomatic Logo" className="logo-pulse" style={{ height: '100px' }} />
        </div>
        <div className="loader-bar-container mb-3">
          <div className="loader-bar"></div>
        </div>
        <p className="loading-text text-white">Loading innovative solutions...</p>
      </div>
    </div>
  );
};

export default Preloader;
