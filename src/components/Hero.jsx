import React from 'react';
import { ArrowRight, BookOpen, Users, Sprout, Award } from 'lucide-react';

export default function Hero({ t }) {
  return (
    <section 
      id="home"
      style={{
        position: 'relative',
        minHeight: '85vh',
        background: 'linear-gradient(135deg, var(--primary-deep) 0%, hsl(158, 65%, 6%) 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        padding: '5rem 0'
      }}
    >
      {/* Decorative Glowing Orbs */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(197, 168, 128, 0.1) 0%, rgba(19, 78, 58, 0) 70%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(19, 78, 58, 0.25) 0%, rgba(0, 0, 0, 0) 70%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="hero-grid">
          
          {/* Hero Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(197, 168, 128, 0.15)', border: '1px solid rgba(197, 168, 128, 0.3)', padding: '0.4rem 1.25rem', borderRadius: 'var(--radius-full)', width: 'fit-content' }}>
              <span style={{ color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                ⭐ {t.heroLeaderTitle}
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 4vw, 3.75rem)',
              lineHeight: 1.15,
              color: 'white',
              fontWeight: 800
            }}>
              {t.heroTitle.split(',')[0]}, <br />
              <span className="gold-gradient-text">{t.heroTitle.split(',')[1] || ''}</span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: 'rgba(255, 255, 255, 0.85)',
              maxWidth: '560px',
              lineHeight: 1.7
            }}>
              {t.heroSubtitle}
            </p>

            {/* Quick Metrics */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              maxWidth: '540px'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }} className="hero-stats-sub">
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Users size={20} style={{ color: 'var(--accent-gold)' }} />
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{t.heroStat1}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <BookOpen size={20} style={{ color: 'var(--accent-gold)' }} />
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{t.heroStat2}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Sprout size={20} style={{ color: 'var(--accent-gold)' }} />
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{t.heroStat3}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              <a href="#pillars" className="btn btn-primary" style={{ background: 'var(--primary-glow)', border: '1px solid var(--accent-gold)' }}>
                {t.btnExplore} <ArrowRight size={18} />
              </a>
              <a href="#farmers" className="btn btn-outline-white">
                {t.btnSchemes}
              </a>
            </div>
          </div>

          {/* Hero Right: Visionary Leader Graphic */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '420px',
              aspectRatio: '0.9',
              borderRadius: 'var(--radius-lg)',
              border: '4px solid var(--accent-gold)',
              boxShadow: 'var(--shadow-lg), var(--shadow-gold)',
              overflow: 'hidden'
            }}>
              <img 
                src="/hero_leader.png" 
                alt={t.heroLeaderName} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
              
              {/* Leader Intro overlay card */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                background: 'linear-gradient(to top, rgba(12, 38, 28, 0.95) 75%, rgba(12, 38, 28, 0) 100%)',
                padding: '1.5rem',
                borderTop: '1px solid rgba(197, 168, 128, 0.3)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.25rem', fontWeight: 700 }}>
                    {t.heroLeaderName}
                  </h3>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.3)', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>
                    Sarpanch / Ambassador
                  </span>
                </div>
                <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                  {t.heroLeaderBio}
                </p>
              </div>
            </div>

            {/* Glowing Medal badge */}
            <div style={{
              position: 'absolute',
              top: '-15px',
              left: '-15px',
              background: 'linear-gradient(135deg, var(--accent-gold) 0%, var(--accent-gold-dark) 100%)',
              color: 'var(--primary-deep)',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-md)',
              border: '2px solid white',
              zIndex: 3,
              animation: 'pulseGold 2.5s infinite'
            }}>
              <Award size={28} />
            </div>
          </div>

        </div>
      </div>

      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            text-align: center;
          }
          .hero-grid > div {
            align-items: center !important;
          }
          .hero-stats-sub {
            justify-content: center !important;
          }
          .hero-stats-sub > div {
            justify-content: center;
          }
          .btn {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
