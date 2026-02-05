import React from 'react';
import garlandVideo from '../../assets/Garland_Machine.mp4';

const Hero = () => {
  const handleScrollToInnovation = () => {
    const innovationSection = document.querySelector('#innovation');
    if (innovationSection) {
      innovationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <div className="video-background">
          <video autoPlay loop muted playsInline className="video-bg">
            <source src={garlandVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="hero-gradient"></div>
      </div>
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-7">
            <div className="hero-content animate-on-scroll animate-in">
              <div className="hero-badge mb-4">
                <span className="badge-icon">🏆</span>
                <span>India's First Floral Automation Company</span>
              </div>
              <h1 className="hero-title mb-4">
                Revolutionizing <span className="text-gradient">Automation</span>
                <br />
                <span className="typing-text">One Knot at a Time</span>
              </h1>
              <p className="hero-description mb-4">
                Transform your business with cutting-edge knotting technology for Flower Garland Makers.
              </p>
              <div className="hero-cta">
                <button
                  className="btn btn-primary btn-lg cta-primary me-3 pulse-btn"
                  onClick={handleScrollToInnovation}
                >
                  <i className="fas fa-rocket me-2"></i>Discover Innovation
                </button>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="hero-visual animate-on-scroll animate-in">
              <div className="product-showcase"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll to explore</p>
      </div>
    </section>
  );
};

export default Hero;
