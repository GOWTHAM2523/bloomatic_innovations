import React from 'react';
import footerLogo from '../../assets/header_logo.png';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row g-4 justify-content-between">
          <div className="col-lg-5 col-md-6">
            <div className="footer-brand animate-on-scroll animate-in">
              <div className="mb-3">
                <img src={footerLogo} alt="Bloomatic Innovations" className="img-fluid" style={{ maxWidth: '220px' }} />
              </div>
              <p>Transforming Floral industries through innovative knotting technology. Leading the automation revolution, one knot at a time.</p>
              <div className="footer-social">
                <a href="https://www.linkedin.com/company/bloomatic-innovations/" className="hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                <a href="#" className="hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
                <a href="#" className="hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <div className="footer-links animate-on-scroll animate-in">
              <h5>Company</h5>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#innovation">Innovation</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="footer-contact animate-on-scroll animate-in">
              <h5>Get in Touch</h5>
              <ul className="contact-list">
                <li className="contact-item" style={{ cursor: 'pointer' }}>
                  <i className="fas fa-map-marker-alt"></i>
                  <a href="https://www.google.com/maps/dir//AIC+RAISE+Business+Incubator,+AIC+Raise+Business+Incubator,+Coimbatore,+Madukkarai,+Tamil+Nadu+641021/@11.0263681,76.9988664,15z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x3ba85b1072f0a6a7:0x40c812a7d5394fdf!2m2!1d76.971674!2d10.9282817?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
                    AIC Raise Business Incubator, Coimbatore, Madukkarai, Tamil Nadu 641021
                  </a>
                </li>
                <li className="contact-item" style={{ cursor: 'pointer' }}>
                  <i className="fas fa-phone"></i>
                  <a href="tel:+919629002119">+91 96290 02119</a>
                </li>
                <li className="contact-item" style={{ cursor: 'pointer' }}>
                  <i className="fas fa-envelope"></i>
                  <a href="mailto:hello@florumnexus.com">hello@florumnexus.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p>© 2024 Bloomatic Innovations Private Limited. All rights reserved.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p>Made with <i className="fas fa-heart text-danger heartbeat"></i> in India</p>
            </div>
          </div>
        </div>
      </div>
      <button className="back-to-top visible" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <i className="fas fa-arrow-up"></i>
      </button>
    </footer>
  );
};

export default Footer;
