import React from 'react';

const Features = () => {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="section-header text-center mb-5 animate-on-scroll animate-in">
          <span className="section-badge">Why Choose Us</span>
          <h2 className="section-title">Game-Changing Features</h2>
          <p className="section-subtitle">Experience the perfect blend of tradition and technology</p>
        </div>
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="feature-card premium hover-lift animate-on-scroll border-primary animate-in" style={{ animationDelay: '0s' }}>
              <div className="feature-icon text-primary"><i className="fas fa-tachometer-alt"></i></div>
              <h4>Lightning Fast</h4>
              <p>Complete garland making in minutes, not hours. Increase productivity by up to 60%.</p>
              <ul className="feature-list">
                <li><i className="fas fa-check"></i> 50 garlands/day</li>
                <li><i className="fas fa-check"></i> Consistent speed</li>
                <li><i className="fas fa-check"></i> No fatigue</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="feature-card premium hover-lift animate-on-scroll border-success animate-in" style={{ animationDelay: '0.2s' }}>
              <div className="feature-icon text-success"><i className="fas fa-crosshairs"></i></div>
              <h4>Precision Perfect</h4>
              <p>Every knot tied with artisan-level precision. 98% accuracy guaranteed.</p>
              <ul className="feature-list">
                <li><i className="fas fa-check"></i> Uniform tension</li>
                <li><i className="fas fa-check"></i> Perfect alignment</li>
                <li><i className="fas fa-check"></i> Garland Customization</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="feature-card premium hover-lift animate-on-scroll border-warning animate-in" style={{ animationDelay: '0.4s' }}>
              <div className="feature-icon text-warning"><i className="fas fa-brain"></i></div>
              <h4>Smart Technology</h4>
              <p>AI-powered stem detection and intelligent threading system.</p>
              <ul className="feature-list">
                <li><i className="fas fa-check"></i> Auto detection</li>
                <li><i className="fas fa-check"></i> Adaptive learning</li>
                <li><i className="fas fa-check"></i> Error prevention</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
