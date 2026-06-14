import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials({ t }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  const citizenQuotes = [
    {
      author: t.testi1Author,
      role: t.testi1Role,
      text: t.testi1Quote,
      avatar: "🌾"
    },
    {
      author: t.testi2Author,
      role: t.testi2Role,
      text: t.testi2Quote,
      avatar: "🎓"
    },
    {
      author: t.testi3Author,
      role: t.testi3Role,
      text: t.testi3Quote,
      avatar: "🏛️"
    }
  ];

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % citizenQuotes.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + citizenQuotes.length) % citizenQuotes.length);
  };

  const active = citizenQuotes[currentIdx];

  return (
    <section className="section-padding" style={{ background: 'var(--bg-cream)', borderBottom: '1px solid rgba(19, 78, 58, 0.05)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
            {t.testimonialHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ margin: '0 auto', fontSize: '1.05rem' }}>
            {t.testimonialSubheading}
          </p>
        </div>

        {/* Slideshow Card */}
        <div 
          className="card animate-fade-in"
          key={currentIdx}
          style={{
            background: 'var(--bg-pure)',
            padding: '3rem',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid rgba(197, 168, 128, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '1.5rem',
            position: 'relative',
            borderRadius: 'var(--radius-lg)'
          }}
        >
          {/* Quote Icon */}
          <div style={{
            color: 'var(--accent-gold-light)',
            position: 'absolute',
            top: '20px',
            left: '30px',
            opacity: 0.8
          }}>
            <Quote size={56} />
          </div>

          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'var(--primary-light)',
            color: 'var(--primary-green)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            boxShadow: 'var(--shadow-sm)',
            border: '2px solid var(--accent-gold)'
          }}>
            {active.avatar}
          </div>

          <p style={{
            fontSize: '1.2rem',
            fontStyle: 'italic',
            lineHeight: 1.7,
            color: 'var(--text-dark)',
            fontWeight: 500,
            maxWidth: '650px',
            position: 'relative',
            zIndex: 2
          }}>
            "{active.text}"
          </p>

          <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '1rem', width: '100%' }}>
            <h4 style={{ fontSize: '1.1rem', color: 'var(--primary-deep)', fontWeight: 800 }}>
              {active.author}
            </h4>
            <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-gold-dark)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '0.2rem' }}>
              {active.role}
            </p>
          </div>

          {/* Slide Indicators */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            {citizenQuotes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIdx(idx)}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: currentIdx === idx ? 'var(--primary-green)' : 'rgba(0,0,0,0.15)',
                  transition: 'var(--transition-smooth)'
                }}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div style={{
            position: 'absolute',
            width: '100%',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            justifyContent: 'space-between',
            padding: '0 1rem',
            pointerEvents: 'none'
          }} className="slide-arrows">
            <button 
              onClick={handlePrev} 
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'white',
                border: '1px solid rgba(0,0,0,0.08)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                pointerEvents: 'auto',
                color: 'var(--primary-deep)',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => { e.target.style.background = 'var(--primary-light)'; }}
              onMouseLeave={(e) => { e.target.style.background = 'white'; }}
            >
              <ChevronLeft size={24} />
            </button>
            
            <button 
              onClick={handleNext} 
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'white',
                border: '1px solid rgba(0,0,0,0.08)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                pointerEvents: 'auto',
                color: 'var(--primary-deep)',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => { e.target.style.background = 'var(--primary-light)'; }}
              onMouseLeave={(e) => { e.target.style.background = 'white'; }}
            >
              <ChevronRight size={24} />
            </button>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .slide-arrows {
            position: static !important;
            transform: none !important;
            justify-content: center !important;
            gap: 2rem !important;
            margin-top: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
