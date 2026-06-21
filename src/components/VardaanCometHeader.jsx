import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const VardaanCometHeader = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: scrolled ? '0.5rem 2rem' : '0.75rem 2rem',
    background: scrolled ? 'rgba(253, 248, 240, 0.85)' : 'rgba(253, 248, 240, 0.5)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.08)' : 'none',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottom: scrolled ? '1px solid rgba(212, 175, 55, 0.3)' : '1px solid rgba(212, 175, 55, 0.1)',
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
    color: '#1e293b',
  };

  const logoImgStyle = {
    height: scrolled ? '32px' : '40px',
    transition: 'all 0.3s ease',
    objectFit: 'contain',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
  };

  const textStyle = {
    fontFamily: "'Inter', sans-serif",
    fontWeight: '800',
    fontSize: scrolled ? '1.25rem' : '1.5rem',
    color: '#111827',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    transition: 'all 0.3s ease',
  };

  return (
    <header style={headerStyle}>
      <Link to="/" style={logoStyle}>
        <img 
          src="https://res.cloudinary.com/dxwszplz7/image/upload/v1782051785/Vardaan_Comet-removebg-preview_dsut6f_1_muhlte.png" 
          alt="Vardaan Comet Logo" 
          style={logoImgStyle} 
        />
        <span style={textStyle}>Vardaan Comet</span>
      </Link>
    </header>
  );
};

export default VardaanCometHeader;
