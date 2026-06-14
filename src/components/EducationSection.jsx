import React, { useState } from 'react';
import { BookOpen, Laptop, Award, Search, FileText, X } from 'lucide-react';

export default function EducationSection({ t }) {
  const [bookSearch, setBookSearch] = useState('');
  const [activeBook, setActiveBook] = useState(null);

  const stats = [
    { label: t.eduStatEnrolled, val: "2,800+", icon: <BookOpen size={24} /> },
    { label: t.eduStatLabs, val: "4 Labs", icon: <Laptop size={24} /> },
    { label: t.eduStatScholarships, val: "150+", icon: <Award size={24} /> },
    { label: t.eduStatClassrooms, val: "12 Rooms", icon: <Laptop size={24} /> }
  ];

  const booksList = [
    { id: 'sci10', title: 'Science Class X', subject: 'Science', pages: 284, content: 'Chapter 1: Chemical Reactions and Equations. Chapter 2: Acids, Bases and Salts. Chapter 3: Metals and Non-metals...' },
    { id: 'math10', title: 'Mathematics Class X', subject: 'Mathematics', pages: 340, content: 'Chapter 1: Real Numbers. Chapter 2: Polynomials. Chapter 3: Pair of Linear Equations in Two Variables...' },
    { id: 'hist9', title: 'History Class IX', subject: 'Social Studies', pages: 210, content: 'Chapter 1: The French Revolution. Chapter 2: Socialism in Europe. Chapter 3: Nazism and the Rise of Hitler...' },
    { id: 'devgram', title: 'Devanagari Vyakaran (Grammar)', subject: 'Hindi Language', pages: 180, content: 'अध्याय १: वर्ण विचार। अध्याय २: शब्द भेद। अध्याय ३: संधि एवं समास की विस्तृत व्याख्या...' }
  ];

  const filteredBooks = booksList.filter(book => 
    book.title.toLowerCase().includes(bookSearch.toLowerCase()) || 
    book.subject.toLowerCase().includes(bookSearch.toLowerCase())
  );

  return (
    <section id="education" className="section-padding" style={{ background: 'var(--bg-cream)', borderBottom: '1px solid rgba(19, 78, 58, 0.05)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
            {t.educationHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            {t.educationSubheading}
          </p>
        </div>

        {/* Quick Stats Banner */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
          marginBottom: '4rem'
        }} className="edu-stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="card" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              padding: '1.5rem',
              background: 'var(--bg-pure)'
            }}>
              <div style={{
                background: 'var(--accent-gold-light)',
                color: 'var(--accent-gold-dark)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)'
              }}>
                {stat.icon}
              </div>
              <div>
                <h4 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-deep)', lineHeight: 1.1 }}>
                  {stat.val}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '3rem',
          alignItems: 'stretch'
        }} className="edu-grid-layout">
          
          {/* Left Side: Info cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Computer lab card */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{
                background: 'var(--primary-light)',
                color: 'var(--primary-green)',
                width: 'fit-content',
                padding: '0.5rem',
                borderRadius: 'var(--radius-sm)'
              }}>
                <Laptop size={28} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-deep)' }}>{t.eduCenterTitle}</h3>
              <p style={{ fontSize: '0.95rem' }}>{t.eduCenterDesc}</p>
            </div>

            {/* Scholarships card */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-deep)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award style={{ color: 'var(--accent-gold)' }} /> {t.eduScholarshipsTitle}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '1rem' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-deep)' }}>{t.eduSchol1Name}</h4>
                  <p style={{ fontSize: '0.85rem' }}>{t.eduSchol1Desc}</p>
                </div>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '1rem' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-deep)' }}>{t.eduSchol2Name}</h4>
                  <p style={{ fontSize: '0.85rem' }}>{t.eduSchol2Desc}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: E-Library Interactive Portal */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--primary-deep)', marginBottom: '0.5rem' }}>
                📖 {t.eduLibraryTitle}
              </h3>
              <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>{t.eduLibraryDesc}</p>

              {/* Search bar */}
              <div style={{ position: 'relative' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  placeholder={t.langLabel === 'हिंदी' ? "किताब या विषय खोजें..." : "Search textbooks by title or subject..."}
                  value={bookSearch}
                  onChange={(e) => setBookSearch(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                    border: '1px solid rgba(19, 78, 58, 0.15)',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    background: 'var(--bg-cream)'
                  }}
                />
              </div>
            </div>

            {/* Books List Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', flexGrow: 1 }} className="books-list-grid">
              {filteredBooks.map((book) => (
                <div 
                  key={book.id} 
                  style={{
                    background: 'var(--bg-cream)',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem'
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--accent-gold-dark)', fontWeight: 700 }}>
                      {book.subject}
                    </span>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-deep)', marginTop: '0.2rem' }}>
                      {book.title}
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{book.pages} Pages</p>
                  </div>
                  
                  <button 
                    onClick={() => setActiveBook(book)}
                    className="btn btn-primary"
                    style={{
                      padding: '0.4rem 0.85rem',
                      fontSize: '0.8rem',
                      alignSelf: 'flex-start',
                      borderRadius: 'var(--radius-sm)'
                    }}
                  >
                    {t.btnAccessPortal === 'Access Digital Library' ? 'Read Online' : 'पढ़ें'}
                  </button>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

      {/* Book E-Reader Modal */}
      {activeBook && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '1rem'
        }}>
          <div className="card animate-fade-in" style={{
            width: '100%',
            maxWidth: '600px',
            background: '#faf6ee', // Warm book paper color
            padding: '2.5rem',
            border: '2px solid var(--accent-gold)',
            position: 'relative',
            maxHeight: '85vh',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}>
            <button 
              onClick={() => setActiveBook(null)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--primary-deep)'
              }}
            >
              <X size={24} />
            </button>

            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold-dark)', fontWeight: 700, textTransform: 'uppercase' }}>
                📖 Suryapura Digital School Reader
              </span>
              <h3 style={{ fontSize: '1.6rem', color: 'var(--primary-deep)', marginTop: '0.25rem' }}>
                {activeBook.title}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Subject: {activeBook.subject} | {activeBook.pages} Pages</p>
            </div>

            <div style={{
              background: '#fcfcfc',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'serif',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              overflowY: 'auto',
              flexGrow: 1,
              color: '#333'
            }}>
              <p>{activeBook.content}</p>
              <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                [Digital learning materials provided by the Panchayat Education Board. This is a demonstration view.]
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Page 1 of {activeBook.pages}</span>
              <button onClick={() => setActiveBook(null)} className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 992px) {
          .edu-stats-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .edu-grid-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          .edu-stats-grid {
            grid-template-columns: 1fr !important;
          }
          .books-list-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
