import React, { useRef } from 'react';
import emailjs from 'emailjs-com';

const Contact = () => {
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);
    const messageBody = `
      Name: ${formData.get('name')}
      Email: ${formData.get('email')}
      Phone: ${formData.get('phone')}
      Company: ${formData.get('company') || 'N/A'}
      Message: ${formData.get('message')}
    `;

    emailjs
      .send(
        'service_paygn2q', 
        'template_egi4nyl', 
        {
          message: messageBody,
        },
        'JUTCi9aH2tWaD7-87' 
      )
      .then(
        (result) => {
          console.log('Email sent successfully:', result.text);
          alert('Your message has been sent successfully!');
        },
        (error) => {
          console.error('Error sending email:', error.text);
          alert('Failed to send your message. Please try again later.');
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto text-center mb-5 animate-on-scroll animate-in">
            <span className="badge bg-warning text-dark px-3 py-2 mb-3">Contact Us</span>
            <h2 className="display-5 fw-bold mb-4 text-white">Let's Tie This Knot Together</h2>
            <p className="lead text-light">Ready to transform your business with innovative knotting solutions?</p>
          </div>
        </div>
        <div className="row g-5">
          <div className="col-lg-6 order-lg-1 order-2">
            <div className="contact-info-card animate-on-scroll animate-in">
              <h4 className="mb-4 text-warning"><i className="fas fa-map-marker-alt me-2"></i>Get In Touch</h4>
              <div className="contact-info">
                <div className="contact-item hover-lift">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <strong>Address</strong>
                    <p>AIC Raise, Coimbatore, Tamil Nadu</p>
                  </div>
                </div>
                <div className="contact-item hover-lift">
                  <i className="fas fa-phone"></i>
                  <div>
                    <strong>Phone</strong>
                    <p><a href="tel:+919629002119">+91 96290 02119</a></p>
                  </div>
                </div>
                <div className="contact-item hover-lift">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <strong>Email</strong>
                    <p><a href="mailto:hello@florumnexus.com">hello@florumnexus.com</a></p>
                  </div>
                </div>
                <div className="contact-item hover-lift">
                  <i className="fas fa-globe"></i>
                  <div>
                    <strong>Website</strong>
                    <p><a href="https://www.bloomatic.in" target="_blank" rel="noopener noreferrer">www.bloomatic.in</a></p>
                  </div>
                </div>
              </div>
              <div className="social-section mt-4">
                <h5 className="text-warning mb-3">Follow Us</h5>
                <div className="social-links">
                  <a href="https://www.linkedin.com/company/bloomatic-innovations/" className="social-link linkedin hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
                  <a href="https://www.linkedin.com/company/bloomatic-innovations/" className="social-link instagram hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                  <a href="https://www.linkedin.com/company/bloomatic-innovations/" className="social-link twitter hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
                  <a href="https://www.linkedin.com/company/bloomatic-innovations/" className="social-link youtube hover-bounce" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 order-lg-2 order-1 mb-5 mb-lg-0">
            <div className="contact-form-card animate-on-scroll animate-in">
              <h4 className="mb-4">
                <i className="fas fa-paper-plane me-2 text-warning"></i>Send us a Message
              </h4>
              <form ref={form} onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control enhanced-input"
                        id="name"
                        name="name"
                        placeholder="Your Name"
                        required
                      />
                      <label htmlFor="name">
                        <i className="fas fa-user me-2"></i>Your Name *
                      </label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className="form-control enhanced-input"
                        id="email"
                        name="email"
                        placeholder="Your Email"
                        required
                      />
                      <label htmlFor="email">
                        <i className="fas fa-envelope me-2"></i>Your Email *
                      </label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="tel"
                        className="form-control enhanced-input"
                        id="phone"
                        name="phone"
                        placeholder="Your Phone"
                        required
                      />
                      <label htmlFor="phone">
                        <i className="fas fa-phone me-2"></i>Your Phone *
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control enhanced-input"
                        id="company"
                        name="company"
                        placeholder="Your Company (optional)"
                      />
                      <label htmlFor="company">
                        <i className="fas fa-building me-2"></i>Your Company (optional)
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control enhanced-input"
                        id="message"
                        name="message"
                        placeholder="Tell us about your requirements"
                        required
                        style={{ height: '150px' }}
                      ></textarea>
                      <label htmlFor="message">
                        <i className="fas fa-comment me-2"></i>Your Message *
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-warning btn-lg w-100 py-3 rounded-pill enhanced-btn"
                    >
                      <i className="fas fa-paper-plane me-2"></i>Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="cta-section animate-on-scroll animate-in">
              <h5 className="text-warning mb-2">Ready to Innovate?</h5>
              <p className="text-light mb-0">Let's connect. Let's innovate. Let's build the future of automation—knot by knot.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
