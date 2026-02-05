import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';

const ServiceRequestForm = () => {
    const form = useRef();
    const [selectedServices, setSelectedServices] = useState([]);

    const services = [
        "Product & Innovation Services",
        "Grant & Funding Readiness Services",
        "Digital Fabrication & Prototyping Services",
        "Training, Workshops & Sessions",
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(form.current);
        const messageBody = `
      Name: ${formData.get('name')}
      Company/Institution: ${formData.get('company')}
      Phone: ${formData.get('phone')}
      Email: ${formData.get('email')}
      Services Needed: ${selectedServices.join(', ')}
      Message: ${formData.get('message') || 'N/A'}
    `;

        emailjs
            .send(
                'service_paygn2q', // Replace with your EmailJS service ID
                'template_egi4nyl', // Replace with your EmailJS template ID
                {
                    message: messageBody,
                },
                'JUTCi9aH2tWaD7-87' // Replace with your EmailJS public key
            )
            .then(
                (result) => {
                    console.log('Email sent successfully:', result.text);
                    alert('Your request has been sent successfully!');
                },
                (error) => {
                    console.error('Error sending email:', error.text);
                    alert('Failed to send your request. Please try again later.');
                }
            );
    };

    const handleWhatsApp = () => {
        const formData = new FormData(form.current);
        const message = `Name: ${formData.get('name')}
Company/Institution: ${formData.get('company')}
Phone: ${formData.get('phone')}
Email: ${formData.get('email')}
Services Needed: ${selectedServices.join(', ')}
Message: ${formData.get('message') || 'N/A'}`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/919629002119?text=${encodedMessage}`, '_blank');
    };

    const handleServiceChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setSelectedServices((prev) => [...prev, value]);
        } else {
            setSelectedServices((prev) => prev.filter((service) => service !== value));
        }
    };

    return (
        <div className="service-request-form py-5" style={{ backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px' }}>
            <h2 className="text-center mb-4">Request Our Services</h2>
            <form ref={form} onSubmit={handleSubmit} className="needs-validation" noValidate>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                        Name <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" className="form-control" id="name" name="name" required style={{ borderRadius: '5px' }} />
                </div>
                <div className="mb-3">
                    <label htmlFor="company" className="form-label">
                        Company/Institution Name <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" className="form-control" id="company" name="company" required style={{ borderRadius: '5px' }} />
                </div>
                <div className="mb-3">
                    <label htmlFor="phone" className="form-label">
                        Phone <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="tel" className="form-control" id="phone" name="phone" required style={{ borderRadius: '5px' }} />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                        Email <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="email" className="form-control" id="email" name="email" required style={{ borderRadius: '5px' }} />
                </div>
                <div className="mb-3">
                    <label className="form-label">
                        What type of service do you need? <span style={{ color: 'red' }}>*</span>
                    </label>
                    <div>
                        {services.map((service, index) => (
                            <div key={index} className="form-check">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id={`service-${index}`}
                                    value={service}
                                    onChange={handleServiceChange}
                                />
                                <label className="form-check-label" htmlFor={`service-${index}`}>
                                    {service}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message (Optional)</label>
                    <textarea className="form-control" id="message" name="message" rows="4" style={{ borderRadius: '5px' }}></textarea>
                </div>
                <div className="d-flex flex-column flex-md-row justify-content-between gap-3"> {/* Added responsive layout */}
                    <button type="submit" className="btn btn-primary w-100 w-md-auto" style={{ borderRadius: '5px' }}>Send Request</button>
                    <button type="button" className="btn btn-success w-100 w-md-auto" onClick={handleWhatsApp} style={{ borderRadius: '5px' }}>Send via WhatsApp</button>
                </div>
            </form>
        </div>
    );
};

export default ServiceRequestForm;