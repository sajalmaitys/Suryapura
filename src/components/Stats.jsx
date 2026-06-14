import React, { useState } from 'react';
import { Home, Sprout, GraduationCap, Milestone, Droplets, ArrowRight } from 'lucide-react';

export default function Stats({ t }) {
  const [activeStat, setActiveStat] = useState(null);

  const statsData = [
    {
      id: 'households',
      icon: <Home size={32} />,
      label: t.statHouseholds,
      val: t.statsHouseholdsVal,
      details: {
        hi: "सभी घरों में 100% बिजली कवरेज और 90% घरों में सुरक्षित नल का पानी पहुंच चुका है।",
        en: "100% electricity coverage achieved and 90% piped potable water connections across all village homes."
      }
    },
    {
      id: 'farmers',
      icon: <Sprout size={32} />,
      label: t.statFarmers,
      val: t.statsFarmersVal,
      details: {
        hi: "500 से अधिक किसान ड्रिप सिंचाई का उपयोग कर रहे हैं। 250+ किसान जैविक खेती में संलग्न हैं।",
        en: "Over 500 farmers actively using smart drip irrigation, and 250+ certified for organic crop farming."
      }
    },
    {
      id: 'students',
      icon: <GraduationCap size={32} />,
      label: t.statStudents,
      val: t.statsStudentsVal,
      details: {
        hi: "95% स्कूल नामांकन दर। छात्र-शिक्षक अनुपात 25:1 है। डिजिटल लाइब्रेरी में रोज़ 150+ बच्चे पढ़ते हैं।",
        en: "95% enrollment rate with 25:1 student-teacher ratio. Daily 150+ student log-ins on digital learning tablets."
      }
    },
    {
      id: 'roads',
      icon: <Milestone size={32} />,
      label: t.statRoads,
      val: t.statsRoadsVal,
      details: {
        hi: "वाराणसी राजमार्ग से जोड़ने वाली 48 किमी पक्की हर-मौसम सड़क निर्मित। सभी प्रमुख मार्ग सोलर लाइटों से लैस हैं।",
        en: "48 km of all-weather concrete roads linking Suryapura to the highway. Main streets feature smart LEDs."
      }
    },
    {
      id: 'water',
      icon: <Droplets size={32} />,
      label: t.statWater,
      val: t.statsWaterVal,
      details: {
        hi: "15 नए जल शोधन केंद्र (RO प्लांट्स) चालू, जो सभी निवासियों को ₹5 प्रति 20 लीटर में शुद्ध पेयजल प्रदान करते हैं।",
        en: "15 solar-powered RO water purification plants offering pure drinking water to all citizens at ₹5 per 20 liters."
      }
    }
  ];

  return (
    <section className="section-padding" style={{ background: 'var(--bg-pure)', borderBottom: '1px solid rgba(19, 78, 58, 0.05)' }}>
      <div className="container">
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', position: 'relative', display: 'inline-block' }}>
            {t.statsHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            {t.statsSubheading}
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '1.5rem',
          marginBottom: '2rem'
        }} className="stats-grid">
          {statsData.map((stat) => (
            <div 
              key={stat.id}
              onClick={() => setActiveStat(activeStat === stat.id ? null : stat.id)}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2rem 1rem',
                cursor: 'pointer',
                borderWidth: '2px',
                borderColor: activeStat === stat.id ? 'var(--accent-gold)' : 'rgba(19, 78, 58, 0.05)',
                background: activeStat === stat.id ? 'var(--accent-gold-light)' : 'var(--bg-pure)',
                transition: 'var(--transition-bounce)'
              }}
            >
              <div style={{
                color: activeStat === stat.id ? 'var(--primary-deep)' : 'var(--accent-gold)',
                marginBottom: '1rem',
                transition: 'var(--transition-smooth)'
              }}>
                {stat.icon}
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.25rem', color: 'var(--primary-deep)' }}>
                {stat.val}
              </h3>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                {stat.label}
              </p>
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold-dark)', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {activeStat === stat.id ? 'Click to hide' : 'Click to details'}
              </span>
            </div>
          ))}
        </div>

        {/* Expandable Details Box */}
        {activeStat && (
          <div 
            className="animate-fade-in"
            style={{
              background: 'var(--primary-deep)',
              color: 'white',
              padding: '2rem',
              borderRadius: 'var(--radius-md)',
              borderLeft: '5px solid var(--accent-gold)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem'
            }}
            className="stat-details-panel"
          >
            <div>
              <h4 style={{ color: 'var(--accent-gold)', fontSize: '1.2rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {statsData.find(s => s.id === activeStat).label} — Key Insights
              </h4>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                {t.langLabel === 'हिंदी' ? statsData.find(s => s.id === activeStat).details.en : statsData.find(s => s.id === activeStat).details.hi}
              </p>
            </div>
            <button 
              onClick={() => setActiveStat(null)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                padding: '0.6rem 1.2rem',
                borderRadius: 'var(--radius-full)',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                whiteSpace: 'nowrap'
              }}
            >
              Close Info
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 992px) {
          .stats-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 576px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
          .stat-details-panel {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
