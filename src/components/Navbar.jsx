import React, { useState, useEffect } from 'react';
import { Globe, Menu, X, Sprout } from 'lucide-react';

export default function Navbar({ lang, setLang, t }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.navHome, href: "#home" },
    { label: t.navPillars, href: "#pillars" },
    { label: t.navFarmers, href: "#farmers" },
    { label: t.navEducation, href: "#education" },
    { label: t.navPanchayat, href: "#panchayat" },
    { label: t.navDigitalId, href: "#digital-services" },
    { label: t.navContact, href: "#feedback" }
  ];

  return (
    <nav 
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: isScrolled ? 'rgba(12, 38, 28, 0.95)' : 'rgba(12, 38, 28, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        color: 'white',
        transition: 'var(--transition-smooth)'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'white' }}>
          <div style={{
            background: 'var(--accent-gold)',
            color: 'var(--primary-deep)',
            padding: '0.5rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Sprout size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', color: 'white', lineHeight: 1.1, fontWeight: 800 }}>
              {t.portalTitle}
            </h1>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', letterSpacing: '1px', textTransform: 'uppercase' }}>
              {t.portalSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          <ul style={{ display: 'flex', gap: '1.75rem', listStyle: 'none', alignItems: 'center' }}>
            {navItems.map((item, idx) => (
              <li key={idx}>
                <a 
                  href={item.href} 
                  style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    textDecoration: 'none',
                    fontWeight: 500,
                    fontSize: '0.95rem',
                    transition: 'var(--transition-smooth)'
                  }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--accent-gold)'}
                  onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: 600,
                fontSize: '0.9rem',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--accent-gold)';
                e.target.style.color = 'var(--primary-deep)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                e.target.style.color = 'white';
              }}
            >
              <Globe size={16} />
              <span>{t.langLabel}</span>
            </button>

            <a 
              href="#digital-services" 
              className="btn btn-accent" 
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
            >
              {t.btnContactUs}
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'none', // Overridden in responsive CSS or styling
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer'
          }}
          className="mobile-toggle-btn"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div 
          style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            width: '100%',
            background: 'var(--primary-deep)',
            borderBottom: '2px solid var(--accent-gold)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 999
          }}
        >
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none' }}>
            {navItems.map((item, idx) => (
              <li key={idx}>
                <a 
                  href={item.href} 
                  onClick={() => setIsOpen(false)}
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: 500,
                    fontSize: '1.1rem',
                    display: 'block'
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              onClick={() => {
                setLang(lang === 'en' ? 'hi' : 'en');
                setIsOpen(false);
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontWeight: 600
              }}
            >
              <Globe size={18} />
              <span>Switch to {lang === 'en' ? 'हिंदी' : 'English'}</span>
            </button>
            <a 
              href="#digital-services" 
              onClick={() => setIsOpen(false)}
              className="btn btn-accent" 
              style={{ width: '100%', padding: '0.75rem' }}
            >
              {t.btnContactUs}
            </a>
          </div>
        </div>
      )}

      {/* Inline styles for responsive navigation */}
      <style>{`
        @media (max-width: 992px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
