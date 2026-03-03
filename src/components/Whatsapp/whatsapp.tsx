'use client'
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const Whatsapp = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 999
    }}>
      <a
        href="https://wa.me/8110099881?text=Hello!%20I%20have%20a%20question%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '56px',
          height: '56px',
          backgroundColor: isHovered ? '#128C7E' : '#25D366',
          borderRadius: '50%',
          boxShadow: '0 8px 20px rgba(37, 211, 102, 0.3)',
          transition: 'all 0.3s ease',
          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
          textDecoration: 'none'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp color="white" size={30} />
      </a>
      
      {/* Tooltip */}
      <div style={{
        position: 'absolute',
        bottom: '70px',
        right: '0',
        backgroundColor: '#1a2634',
        color: 'white',
        padding: '8px 16px',
        borderRadius: '20px',
        fontSize: '14px',
        whiteSpace: 'nowrap',
        opacity: isHovered ? 1 : 0,
        transform: `translateY(${isHovered ? '0' : '10px'})`,
        transition: 'all 0.3s ease',
        pointerEvents: 'none',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}>
        Chat with us
        <div style={{
          position: 'absolute',
          bottom: '-6px',
          right: '20px',
          width: '12px',
          height: '12px',
          backgroundColor: '#1a2634',
          transform: 'rotate(45deg)'
        }}></div>
      </div>
    </div>
  );
};

export default Whatsapp;