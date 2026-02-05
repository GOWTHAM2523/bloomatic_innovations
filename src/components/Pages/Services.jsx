import React, { useEffect, useRef, useState } from 'react';
import Contact from '../Sections/Contact';
import service1 from '../../assets/service_1.png';
import service2 from '../../assets/service_2.png';
import service3a from '../../assets/service_3a.png';
import service3b from '../../assets/service_3b.png';
import service4 from '../../assets/service_4.png';
import emailjs from 'emailjs-com';
import ServiceRequestForm from '../Forms/ServiceRequestForm'; // Import the form component
import WhatsAppFloatingButton from '../UI/WhatsAppFloatingButton';

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const ServiceSection = ({ title, subtitle, content, outcome, whoFor, imageSide = 'right', id, children, image }) => (
    <div id={id} className="service-section py-5">
      <div className="container">
        <div className={`row align-items-center ${imageSide === 'left' ? 'flex-row-reverse' : ''}`}>
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="service-content">
              {subtitle && <span className="badge bg-secondary text-dark mb-3">{subtitle}</span>}
              <h2 className="mb-4 fw-bold" style={{ color: 'var(--primary)' }}>{title}</h2>
              <div className="service-body mb-4">
                {content}
              </div>
              
              {whoFor && (
                <div className="service-target mb-4 p-3 bg-light rounded">
                  <h5 className="fw-bold mb-3"><i className="fas fa-users me-2 text-primary"></i>Who This Is For</h5>
                  <ul className="list-unstyled">
                    {whoFor.map((item, idx) => (
                      <li key={idx} className="mb-2"><i className="fas fa-check-circle text-success me-2"></i>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {outcome && (
                <div className="service-outcome p-3 border-start border-4 border-primary bg-white shadow-sm">
                  <h5 className="fw-bold mb-3">Outcome You Can Expect</h5>
                  <ul className="list-unstyled mb-0">
                    {outcome.map((item, idx) => (
                      <li key={idx} className="mb-2"><i className="fas fa-star text-warning me-2"></i>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {children}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="service-image-container hover-lift rounded-4 overflow-hidden shadow-lg">
              <img 
                src={image || `https://placehold.co/600x400?text=${encodeURIComponent(title)}`} 
                alt={title} 
                className="img-fluid w-100 object-fit-cover" 
                style={{ height: '400px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="services-page pt-5 mt-5">
      <div className="container py-5">
        <div className="text-center mb-5 animate-on-scroll animate-in">
          <span className="section-badge">Our Expertise</span>
          <h1 className="display-4 fw-bold mb-3">Our Services</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
            From idea to execution, we provide the tools, guidance, and technology to bring innovations to life.
          </p>
        </div>

        {/* 1) Product & Innovation Services */}
        <ServiceSection 
          id="product-innovation"
          title="Product & Innovation Services"
          subtitle="From Pain Point to Product"
          imageSide="right"
          image={service1}
          content={
            <>
              <p className="lead fst-italic mb-4">Great products don’t start with ideas. They start with unresolved problems.</p>
              <p>At Bloomatic, we help students, innovators, and early-stage founders convert real-world problems into structured, buildable product concepts. This service is designed for teams that have intent, curiosity, and technical ambition, but need clarity, direction, and engineering realism.</p>
              <h5 className="mt-4 mb-3">What We Do</h5>
              <ul className="list-unstyled">
                <li><i className="fas fa-arrow-right text-primary me-2"></i>Identify and refine real, field-relevant problems</li>
                <li><i className="fas fa-arrow-right text-primary me-2"></i>Translate vague ideas into clear product problem statements</li>
                <li><i className="fas fa-arrow-right text-primary me-2"></i>Define functional requirements and constraints</li>
                <li><i className="fas fa-arrow-right text-primary me-2"></i>Support early concept development and mechanism ideation</li>
                <li><i className="fas fa-arrow-right text-primary me-2"></i>Conduct basic technical and feasibility assessments</li>
                <li><i className="fas fa-arrow-right text-primary me-2"></i>Align product thinking with scalability and manufacturability</li>
              </ul>
            </>
          }
          whoFor={[
            "Student innovation teams",
            "First-time hardware founders",
            "Incubated startups",
            "College innovation cells and labs"
          ]}
          outcome={[
            "A clearly defined problem worth solving",
            "A structured product concept grounded in reality",
            "Early technical direction that avoids costly mistakes"
          ]}
        >
          <p className="mt-3 fst-italic text-muted border-top pt-3">This is not theory. It is applied product thinking informed by hands-on engineering and startup execution.</p>
        </ServiceSection>

        <hr className="my-5" />

        {/* 2) Grant & Funding Readiness Services */}
        <ServiceSection 
          id="grant-funding"
          title="Grant & Funding Readiness Services"
          subtitle="Startup Grant Navigation Program"
          imageSide="left"
          image={service2}
          content={
            <>
              <p className="lead fst-italic mb-4">Government and institutional grants are not won by filling forms. They are won by clarity, logic, and credibility.</p>
              <p>Our Grant Navigation Program helps students and early-stage startups become grant-ready by strengthening the substance of their application, not just the formatting.</p>
              
              <div className="row mt-4">
                <div className="col-md-6">
                  <h6 className="fw-bold text-success">What We Support</h6>
                  <ul className="list-unstyled small">
                    <li><i className="fas fa-check text-success me-2"></i>Identifying relevant grants and schemes</li>
                    <li><i className="fas fa-check text-success me-2"></i>Structuring problem statements and narratives</li>
                    <li><i className="fas fa-check text-success me-2"></i>Defining technical objectives and milestones</li>
                    <li><i className="fas fa-check text-success me-2"></i>Aligning proposals with evaluation criteria</li>
                    <li><i className="fas fa-check text-success me-2"></i>Budget logic and justification review</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h6 className="fw-bold text-danger">What We Do Not Do</h6>
                  <ul className="list-unstyled small">
                    <li><i className="fas fa-times text-danger me-2"></i>We do not guarantee grants</li>
                    <li><i className="fas fa-times text-danger me-2"></i>We do not act as agents or brokers</li>
                    <li><i className="fas fa-times text-danger me-2"></i>We do not submit applications on your behalf</li>
                  </ul>
                </div>
              </div>
            </>
          }
          whoFor={[
            "Student startups applying for their first grant",
            "Early founders navigating government funding",
            "Incubated teams preparing structured proposals"
          ]}
          outcome={[
            "Stronger, clearer grant applications",
            "Improved technical and business articulation",
            "Higher confidence while engaging with funding bodies"
          ]}
        />

        <hr className="my-5" />

        {/* 3) Digital Fabrication & Prototyping Services */}
        <section id="prototyping" className="py-5">
          <div className="text-center mb-5">
            <span className="badge bg-primary mb-2">Prototyping</span>
            <h2 className="fw-bold">Digital Fabrication & Prototyping Services</h2>
            <p className="lead">Ideas move faster when prototypes exist.</p>
            <p className="mx-auto" style={{maxWidth: '800px'}}>Bloomatic offers practical digital fabrication and mechanical design services to support early-stage product development, testing, and iteration.</p>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-header bg-primary text-white py-3">
                  <h4 className="mb-0"><i className="fas fa-cube me-2"></i>3D Printing Services</h4>
                </div>
                <div className="overflow-hidden" style={{ height: '200px' }}>
                  <img src={service3a} alt="3D Printing" className="w-100 h-100 object-fit-cover" />
                </div>
                <div className="card-body p-4">
                  <p className="card-text">We provide rapid prototyping support for functional, test-ready components. Our focus is on usefulness, not decoration.</p>
                  
                  <h6 className="fw-bold mt-4">What We Offer</h6>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-layer-group text-primary me-2"></i>Rapid prototyping for product concepts</li>
                    <li><i className="fas fa-cogs text-primary me-2"></i>Functional test parts for validation</li>
                    <li><i className="fas fa-graduation-cap text-primary me-2"></i>Student project and research components</li>
                    <li><i className="fas fa-wrench text-primary me-2"></i>Low-volume custom mechanical parts</li>
                    <li><i className="fas fa-ruler-combined text-primary me-2"></i>Design checks before fabrication</li>
                  </ul>

                  <div className="mt-4 p-3 bg-light rounded">
                    <strong>Outcome:</strong> Faster iteration cycles, reduced development delays, and physically testable parts.
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-header bg-secondary text-dark py-3">
                  <h4 className="mb-0"><i className="fas fa-drafting-compass me-2"></i>CAD & Mechanical Design</h4>
                </div>
                <div className="overflow-hidden" style={{ height: '200px' }}>
                  <img src={service3b} alt="CAD Design" className="w-100 h-100 object-fit-cover" />
                </div>
                <div className="card-body p-4">
                  <p className="card-text">Good design reduces cost, complexity, and regret. We provide mechanical design and CAD support focused on practicality, assembly logic, and early manufacturability.</p>
                  
                  <h6 className="fw-bold mt-4">What We Support</h6>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-laptop-code text-secondary me-2"></i>3D CAD modeling of parts and assemblies</li>
                    <li><i className="fas fa-lightbulb text-secondary me-2"></i>Concept-to-model translation</li>
                    <li><i className="fas fa-project-diagram text-secondary me-2"></i>Assembly planning and mechanism design</li>
                    <li><i className="fas fa-sync text-secondary me-2"></i>Design iterations for prototyping</li>
                    <li><i className="fas fa-clipboard-check text-secondary me-2"></i>Design-for-manufacturing awareness</li>
                  </ul>

                  <div className="mt-4 p-3 bg-light rounded">
                    <strong>Outcome:</strong> Clean, functional CAD models ready for prototyping and testing.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-5" />

        {/* 4) Training, Workshops & Sessions */}
        <ServiceSection 
          id="training"
          title="Training, Workshops & Sessions"
          subtitle="Practical Learning for Real-World Innovation"
          imageSide="right"
          image={service4}
          content={
            <>
              <p>Bloomatic conducts structured workshops and sessions focused on practical product development, hardware innovation, and startup readiness. These sessions are designed for learning that translates into action, not just certificates.</p>
              
              <h5 className="mt-4 mb-3">Workshop Topics</h5>
              <div className="row g-2">
                {[
                  "How to Navigate Government Grants",
                  "Problem Identification & Validation",
                  "From Idea to Prototype: Hardware Startup Approach",
                  "Introduction to CAD for Product Design",
                  "Rapid Prototyping using 3D Printing",
                  "Engineering Thinking for Innovators"
                ].map((topic, i) => (
                  <div className="col-md-6" key={i}>
                    <div className="p-2 border rounded bg-white small"><i className="fas fa-book-reader text-primary me-2"></i>{topic}</div>
                  </div>
                ))}
              </div>

              <h5 className="mt-4 mb-3">Formats Available</h5>
              <ul className="list-inline" style={{ gap: '3px', flexWrap: 'wrap', display: 'flex' }}> {/* Added spacing for mobile view */}
                <li className="list-inline-item badge bg-info text-dark p-2 me-2">Short workshops (2–3 hours)</li>
                <li className="list-inline-item badge bg-info text-dark p-2 me-2">One-day intensive programs</li>
                <li className="list-inline-item badge bg-info text-dark p-2 me-2">Multi-week learning modules</li>
              </ul>
            </>
          }
          whoFor={[
            "Colleges and universities",
            "Innovation and entrepreneurship cells",
            "Incubators and accelerators",
            "Student cohorts and startup teams"
          ]}
          outcome={[
            "Stronger problem-solving mindset",
            "Practical exposure to product development",
            "Clear understanding of real-world engineering workflows"
          ]}
        />
        
        <hr className="my-5" />

        <div className="mt-5 animate-on-scroll animate-in">
          <div className="text-center mb-4">
            <span className="section-badge">Get Started</span>
            <h2 className="fw-bold">Ready to Innovate?</h2>
            <p className="text-muted">Reach out to us for any inquiries or to start a project.</p>
          </div>
        </div>

        <hr className="my-5" />
        <ServiceRequestForm />
      </div>
      <WhatsAppFloatingButton />
    </div>
  );
};

export default Services;
