import React from 'react';

const WhatsAppFloatingButton = () => {
  const handleWhatsAppClick = () => {
    const message = "Hello, I would like to inquire about your services.";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919629002119?text=${encodedMessage}`, '_blank');
  };

  const isMobile = window.innerWidth <= 768; // Condition to check mobile view

  return (
    <div
      onClick={handleWhatsAppClick}
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        backgroundColor: '#25D366',
        color: '#fff',
        borderRadius: '50%',
        width: isMobile ? '40px' : '60px', 
        height: isMobile ? '40px' : '60px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        cursor: 'pointer',
        zIndex: 1000,
      }}
      title="Chat with us on WhatsApp"
    >
      <i className="fab fa-whatsapp" style={{ fontSize: isMobile ? '20px' : '24px' }}></i> {/* Adjusted icon size for smaller button */}
    </div>
  );
};

export default WhatsAppFloatingButton;