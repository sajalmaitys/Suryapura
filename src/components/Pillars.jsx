import React from 'react';
import { Sprout, BookOpen, Milestone, Building, Fingerprint, CheckCircle, Clock } from 'lucide-react';

export default function Pillars({ t }) {
  const pillarsData = [
    {
      icon: <Sprout size={28} />,
      title: t.pillarFarmerTitle,
      text: t.pillarFarmerText,
      link: "#farmers",
      color: "var(--accent-gold)"
    },
    {
      icon: <BookOpen size={28} />,
      title: t.pillarEducationTitle,
      text: t.pillarEducationText,
      link: "#education",
      color: "var(--accent-gold)"
    },
    {
      icon: <Milestone size={28} />,
      title: t.pillarRoadsTitle,
      text: t.pillarRoadsText,
      link: "#home",
      color: "var(--accent-gold)"
    },
    {
      icon: <Building size={28} />,
      title: t.pillarPanchayatTitle,
      text: t.pillarPanchayatText,
      link: "#panchayat",
      color: "var(--accent-gold)"
    },
    {
      icon: <Fingerprint size={28} />,
      title: t.pillarDigitalIdTitle,
      text: t.pillarDigitalIdText,
      link: "#digital-services",
      color: "var(--accent-gold)"
    }
  ];

  const projectsData = [
    {
      title: t.project1Title,
      desc: t.project1Desc,
      progress: 72,
      status: t.projectStatusOngoing,
      icon: <Clock size={18} style={{ color: 'var(--accent-gold)' }} />,
      badgeColor: 'rgba(197, 168, 128, 0.15)',
      textColor: 'var(--accent-gold-dark)'
    },
    {
      title: t.project2Title,
      desc: t.project2Desc,
      progress: 100,
      status: t.projectStatusCompleted,
      icon: <CheckCircle size={18} style={{ color: '#0f5132' }} />,
      badgeColor: 'rgba(15, 81, 50, 0.12)',
      textColor: '#0f5132'
    },
    {
      title: t.project3Title,
      desc: t.project3Desc,
      progress: 45,
      status: t.projectStatusOngoing,
      icon: <Clock size={18} style={{ color: 'var(--accent-gold)' }} />,
      badgeColor: 'rgba(197, 168, 128, 0.15)',
      textColor: 'var(--accent-gold-dark)'
    },
    {
      title: t.project4Title,
      desc: t.project4Desc,
      progress: 100,
      status: t.projectStatusCompleted,
      icon: <CheckCircle size={18} style={{ color: '#0f5132' }} />,
      badgeColor: 'rgba(15, 81, 50, 0.12)',
      textColor: '#0f5132'
    }
  ];

  return (
    <section id="pillars" className="section-padding" style={{ background: 'var(--bg-cream)' }}>
      <div className="container">
        
        {/* Core Pillars Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
            {t.pillarsHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            {t.pillarsSubheading}
          </p>
        </div>

        {/* Pillars Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '1.5rem',
          marginBottom: '5rem'
        }} className="pillars-grid">
          {pillarsData.map((pillar, idx) => (
            <a 
              key={idx} 
              href={pillar.link}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                textDecoration: 'none',
                color: 'var(--text-dark)',
                padding: '2rem 1.5rem',
                height: '100%'
              }}
            >
              <div style={{
                background: 'var(--primary-light)',
                color: 'var(--primary-green)',
                width: '56px',
                height: '56px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                {pillar.icon}
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: '0.85rem', lineHeight: '1.5', flexGrow: 1 }}>
                {pillar.text}
              </p>
            </a>
          ))}
        </div>

        {/* Ongoing Projects Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            {t.projectsHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            {t.projectsSubheading}
          </p>
        </div>

        {/* Projects Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2rem'
        }} className="projects-grid">
          {projectsData.map((project, idx) => (
            <div 
              key={idx}
              className="card"
              style={{
                background: 'var(--bg-pure)',
                padding: '2rem',
                borderLeft: `6px solid ${project.progress === 100 ? 'var(--primary-green)' : 'var(--accent-gold)'}`,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary-deep)' }}>
                  {project.title}
                </h3>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.3rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  backgroundColor: project.badgeColor,
                  color: project.textColor
                }}>
                  {project.icon}
                  {project.status}
                </span>
              </div>

              <p style={{ fontSize: '0.95rem' }}>
                {project.desc}
              </p>

              {/* Progress Bar Container */}
              <div style={{ marginTop: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t.projectProgress}</span>
                  <span style={{ color: 'var(--primary-deep)' }}>{project.progress}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--primary-light)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${project.progress}%`,
                    height: '100%',
                    background: project.progress === 100 ? 'var(--primary-green)' : 'linear-gradient(90deg, var(--accent-gold) 0%, var(--accent-gold-dark) 100%)',
                    borderRadius: '4px',
                    transition: 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)'
                  }} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 992px) {
          .pillars-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .pillars-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
