import React from 'react';
import innovationImage from '../../assets/Innovation.png';

const Innovation = () => {
  return (
    <section id="innovation" className="innovation-section">
      <div className="container">
        <div className="section-header text-center mb-5 animate-on-scroll animate-in">
          <span className="section-badge">Innovation</span>
          <h2 className="section-title">The Magic Behind the Machine</h2>
          <p className="section-subtitle">Revolutionary automated flower garland technology</p>
        </div>
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="innovation-demo animate-on-scroll animate-in">
              <div className="demo-container">
                <div className="machine-interface text-center">
                  <img src={innovationImage} alt="Machine Interface" className="img-fluid rounded-4" />
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="innovation-content animate-on-scroll animate-in">
              <div className="innovation-card">
                <div className="card-header">
                  <h3><i className="fas fa-cogs me-2 text-warning"></i>Automated Garland Making</h3>
                </div>
                <div className="card-body">
                  <div className="process-list">
                    <div className="process-item hover-lift" style={{ animationDelay: '0s' }}>
                      <div className="process-number">1</div>
                      <div className="process-content">
                        <h5>Flower Detection</h5>
                        <p>Advanced sensors detect and analyze flower stems with precision</p>
                      </div>
                    </div>
                    <div className="process-item hover-lift" style={{ animationDelay: '0.1s' }}>
                      <div className="process-number">2</div>
                      <div className="process-content">
                        <h5>Perfect Alignment</h5>
                        <p>Gentle mechanical arms position each flower for optimal threading</p>
                      </div>
                    </div>
                    <div className="process-item hover-lift" style={{ animationDelay: '0.2s' }}>
                      <div className="process-number">3</div>
                      <div className="process-content">
                        <h5>Precise Threading</h5>
                        <p>Specialized mechanism threads flowers with artisan-like care</p>
                      </div>
                    </div>
                    <div className="process-item hover-lift" style={{ animationDelay: '0.3s' }}>
                      <div className="process-number">4</div>
                      <div className="process-content">
                        <h5>Perfect Knotting</h5>
                        <p>Proprietary knotting technology ensures secure, beautiful results</p>
                      </div>
                    </div>
                  </div>
                  <div className="innovation-quote">
                    <blockquote>
                      <i className="fas fa-quote-left"></i>"If you can dream a task that involves tying, we can automate it."<i className="fas fa-quote-right"></i>
                    </blockquote>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Innovation;
