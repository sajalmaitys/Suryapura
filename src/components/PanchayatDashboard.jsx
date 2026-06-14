import React, { useState } from 'react';
import { Coins, Megaphone, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function PanchayatDashboard({ t }) {
  const [hoverCategory, setHoverCategory] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('agri');

  const budgetCategories = {
    agri: {
      label: t.budgetAgriculture,
      amount: "₹1.8 Crores",
      percentage: 37.5,
      color: "hsl(158, 65%, 25%)",
      items: {
        hi: ["स्मार्ट ड्रिप सिंचाई ग्रिड (४५ किमी पाइपलाइन)", "४ नए सौर संचालित बोरवेल", "८ वर्षा जल संचयन टैंक निर्माण"],
        en: ["Smart drip irrigation grid (45km pipeline)", "4 new solar-powered community tubewells", "8 rainwater harvesting farm-ponds"]
      }
    },
    roads: {
      label: t.budgetRoads,
      amount: "₹1.4 Crores",
      percentage: 29.2,
      color: "var(--accent-gold-dark)",
      items: {
        hi: ["वाराणसी लिंक रोड सुदृढ़ीकरण (६ किमी)", "४०० नए ऑटो-डिमिंग सौर स्ट्रीट लाइट", "मुख्य बाजार नाली कंक्रीटीकरण"],
        en: ["Varanasi Link Road strengthening (6km stretch)", "400 new auto-dimming solar streetlights", "Main Bazaar drainage concreting"]
      }
    },
    edu: {
      label: t.budgetEducation,
      amount: "₹1.0 Crores",
      percentage: 20.8,
      color: "var(--primary-green)",
      items: {
        hi: ["डिजिटल लर्निंग सेंटर कम्प्यूटर्स (५० सेट्स)", "प्राथमिक स्कूल भवन नवीनीकरण", "मेधावी छात्राओं को १०0+ टैबलेट्स"],
        en: ["Digital Learning Center computers (50 sets)", "Primary school building renovation", "100+ Tablets gifted to girl students"]
      }
    },
    health: {
      label: t.budgetHealth,
      amount: "₹0.6 Crores",
      percentage: 12.5,
      color: "var(--accent-gold)",
      items: {
        hi: ["सामुदायिक स्वास्थ्य केंद्र विस्तार", "सप्ताह में २ बार टेलीमेडिसिन डॉक्टरों की उपलब्धता", "स्वच्छता जागरूकता एवं ठोस अपशिष्ट कचरा निपटान"],
        en: ["Community Health Center ward addition", "Bi-weekly telemedicine specialist doctor visits", "Sanitation awareness & solid waste segregation units"]
      }
    }
  };

  // SVG dimensions for Donut Chart
  const size = 260;
  const strokeWidth = 32;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  let currentOffset = 0;

  return (
    <section id="panchayat" className="section-padding" style={{ background: 'var(--primary-deep)', color: 'white' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: 'white' }}>
            {t.panchayatHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.75)' }}>
            {t.panchayatSubheading}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="panchayat-grid">
          
          {/* Left: Interactive Donut Chart Dashboard */}
          <div className="card" style={{
            background: 'var(--bg-dark-card)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '2.5rem',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-gold)' }}>
                📊 {t.panchayatBudgetTitle}
              </h3>
              <span style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600 }}>
                {t.budgetTotal}
              </span>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2.5rem',
              flexWrap: 'wrap'
            }}>
              {/* Donut Chart */}
              <div style={{ position: 'relative', width: size, height: size }}>
                <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                  {Object.keys(budgetCategories).map((key) => {
                    const cat = budgetCategories[key];
                    const strokeLength = (cat.percentage / 100) * circumference;
                    const strokeOffset = circumference - strokeLength + currentOffset;
                    currentOffset -= strokeLength;
                    
                    const isSelected = selectedCategory === key;
                    const isHovered = hoverCategory === key;

                    return (
                      <circle
                        key={key}
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="transparent"
                        stroke={cat.color}
                        strokeWidth={isSelected || isHovered ? strokeWidth + 4 : strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeOffset}
                        strokeLinecap="round"
                        style={{
                          cursor: 'pointer',
                          transition: 'var(--transition-smooth)'
                        }}
                        onMouseEnter={() => setHoverCategory(key)}
                        onMouseLeave={() => setHoverCategory(null)}
                        onClick={() => setSelectedCategory(key)}
                      />
                    );
                  })}
                </svg>
                
                {/* Donut Center text */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  pointerEvents: 'none'
                }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', letterSpacing: '1px' }}>
                    {hoverCategory ? budgetCategories[hoverCategory].label : budgetCategories[selectedCategory].label}
                  </span>
                  <h4 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-gold)', marginTop: '0.15rem' }}>
                    {hoverCategory ? budgetCategories[hoverCategory].amount : budgetCategories[selectedCategory].amount}
                  </h4>
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
                    {hoverCategory ? `${budgetCategories[hoverCategory].percentage}%` : `${budgetCategories[selectedCategory].percentage}%`}
                  </span>
                </div>
              </div>

              {/* Legends list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flexGrow: 1, minWidth: '180px' }}>
                {Object.keys(budgetCategories).map((key) => {
                  const cat = budgetCategories[key];
                  const isSelected = selectedCategory === key;
                  return (
                    <div 
                      key={key}
                      onClick={() => setSelectedCategory(key)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.5rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        background: isSelected ? 'rgba(255,255,255,0.06)' : 'transparent',
                        borderLeft: `4px solid ${cat.color}`,
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <span style={{ fontSize: '0.9rem', fontWeight: isSelected ? 700 : 500 }}>
                        {cat.label}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
                        {cat.amount}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected category detailed audit item list */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)'
            }}>
              <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-gold)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                📁 Funded Projects under {budgetCategories[selectedCategory].label}:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {(t.langLabel === 'हिंदी' ? budgetCategories[selectedCategory].items.en : budgetCategories[selectedCategory].items.hi).map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Public Announcements & Gram Sabha */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Announcements widget */}
            <div className="card" style={{
              background: 'var(--bg-dark-card)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '2.5rem',
              color: 'white'
            }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--accent-gold)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Megaphone /> {t.announcementsTitle}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.8rem',
                    color: 'var(--accent-gold)',
                    fontWeight: 700,
                    marginBottom: '0.5rem'
                  }}>
                    <Calendar size={14} /> {t.announcement1Date}
                  </span>
                  <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.5 }}>
                    {t.announcement1Text}
                  </p>
                </div>

                <div>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.8rem',
                    color: 'var(--accent-gold)',
                    fontWeight: 700,
                    marginBottom: '0.5rem'
                  }}>
                    <Calendar size={14} /> {t.announcement2Date}
                  </span>
                  <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.5 }}>
                    {t.announcement2Text}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Panchayat Contact card */}
            <div className="card" style={{
              background: 'linear-gradient(135deg, var(--accent-gold-dark) 0%, hsl(38, 70%, 25%) 100%)',
              color: 'white',
              padding: '2.5rem',
              border: 'none',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.75rem', color: 'white' }}>
                {t.langLabel === 'हिंदी' ? 'ग्राम सभा में भाग लें' : 'Join the Gram Sabha'}
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                {t.langLabel === 'हिंदी' ? 'हर नागरिक की आवाज महत्वपूर्ण है। सीधे ग्राम पंचायत भवन आएं या नीचे दिए फॉर्म के जरिए अपनी शिकायतें दर्ज कराएं।' : 'Every voice counts in our democracy. Join us at Panchayat Bhavan or use our online feedback panel to log requests.'}
              </p>
              <a href="#feedback" className="btn" style={{
                background: 'white',
                color: 'var(--primary-deep)',
                fontWeight: 700,
                alignSelf: 'flex-start'
              }}>
                {t.langLabel === 'हिंदी' ? 'शिकायत / सुझाव दें' : 'Submit Grievance'} <ArrowRight size={18} />
              </a>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .panchayat-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
