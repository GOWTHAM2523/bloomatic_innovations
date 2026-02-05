import React from 'react';
import aboutImage from '../../assets/about.png';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 order-lg-1 order-2">
            <div className="about-content animate-on-scroll animate-in">
              <span className="section-badge">About Bloomatic</span>
              <h2 className="section-title mb-4">Where Ideas Tie into Innovation</h2>
              <p className="lead mb-4">
                At Bloomatic Innovations Private Limited, we believe that even the simplest acts—like tying a knot—can be transformed into remarkable feats of technology.
              </p>
              <div className="about-highlights">
                <div className="highlight-item hover-lift">
                  <div className="highlight-icon"><i className="fas fa-lightbulb"></i></div>
                  <div>
                    <h5>Our Vision</h5>
                    <p className="lead mb-4">
                      Blending tradition with technology to make flower garland crafting faster, safer, and globally scalable through intelligent automation.
                    </p>
                  </div>
                </div>
                <div className="highlight-item hover-lift">
                  <div className="highlight-icon"><i className="fas fa-bullseye"></i> </div>
                  <div>
                    <h5>Our Mission</h5>
                    <p className="lead mb-4">
                      To empower vendors and artisans with AI-driven machines that enhance productivity, preserve craftsmanship, and build India’s leadership in cultural&nbsp;automation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 order-lg-2 order-1 mb-5 mb-lg-0">
            <div className="about-visual animate-on-scroll animate-in">
              <div className="about-image">
                <img src={aboutImage} alt="Bloomatic Innovations" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
