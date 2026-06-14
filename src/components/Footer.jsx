import React from 'react';
import { Mail, Phone, MapPin, ArrowUp, Sprout } from 'lucide-react';

export default function Footer({ t }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: 'hsl(158, 65%, 7%)',
      color: 'rgba(255, 255, 255, 0.8)',
      padding: '5rem 0 2rem',
      borderTop: '2px solid var(--accent-gold)'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
        
        {/* Top Widgets Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr 1.2fr',
          gap: '4rem',
          alignItems: 'flex-start'
        }} className="footer-grid">
          
          {/* Logo & Description */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                background: 'var(--accent-gold)',
                color: 'var(--primary-deep)',
                padding: '0.4rem',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sprout size={20} />
              </div>
              <h3 style={{ fontSize: '1.3rem', color: 'white', fontWeight: 800 }}>
                {t.portalTitle}
              </h3>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'rgba(255, 255, 255, 0.7)' }}>
              {t.footerDesc}
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ color: 'var(--accent-gold)', fontSize: '1.05rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
              {t.footerLinksHeader}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li>
                <a href="#home" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='var(--accent-gold)'} onMouseLeave={(e)=>e.target.style.color='rgba(255,255,255,0.7)'}>
                  {t.navHome}
                </a>
              </li>
              <li>
                <a href="#pillars" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='var(--accent-gold)'} onMouseLeave={(e)=>e.target.style.color='rgba(255,255,255,0.7)'}>
                  {t.navPillars}
                </a>
              </li>
              <li>
                <a href="#farmers" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='var(--accent-gold)'} onMouseLeave={(e)=>e.target.style.color='rgba(255,255,255,0.7)'}>
                  {t.navFarmers}
                </a>
              </li>
              <li>
                <a href="#education" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='var(--accent-gold)'} onMouseLeave={(e)=>e.target.style.color='rgba(255,255,255,0.7)'}>
                  {t.navEducation}
                </a>
              </li>
              <li>
                <a href="#panchayat" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: '0.2s' }} onMouseEnter={(e)=>e.target.style.color='var(--accent-gold)'} onMouseLeave={(e)=>e.target.style.color='rgba(255,255,255,0.7)'}>
                  {t.navPanchayat}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ color: 'var(--accent-gold)', fontSize: '1.05rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
              {t.footerContactHeader}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} />
                <span>{t.footerAddress}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                <span>{t.footerPhone}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={18} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                <span>{t.footerEmail}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '2rem',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }} className="footer-bottom">
          <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.5)' }}>
            {t.footerCopyright}
          </p>

          <button 
            onClick={scrollToTop}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e)=>e.target.style.background='var(--accent-gold)'}
            onMouseLeave={(e)=>e.target.style.background='rgba(255,255,255,0.06)'}
          >
            <ArrowUp size={20} />
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
