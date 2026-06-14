import React, { useState } from 'react';
import { Copy, Check, Share2, MessageCircle } from 'lucide-react';

const TwitterIcon = ({ size = 16, color = "currentColor", ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function SocialMediaPosts({ t }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const posts = [
    {
      id: 1,
      emoji: "🌾",
      title: t.socialCard1Title,
      text: t.socialCard1Text,
      hashtag: "#SmartVillage #SustainableFarming #Suryapura",
      date: "June 14, 2026",
      likes: "1.2k",
      shares: "340"
    },
    {
      id: 2,
      emoji: "🎓",
      title: t.socialCard2Title,
      text: t.socialCard2Text,
      hashtag: "#DigitalLiteracy #FutureGeneration #EducationForAll",
      date: "June 10, 2026",
      likes: "980",
      shares: "210"
    }
  ];

  const handleCopy = (text, hashtag, idx) => {
    const fullText = `${text}\n\n${hashtag}`;
    navigator.clipboard.writeText(fullText);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleShareTwitter = (text, hashtag) => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text + '\n' + hashtag)}`;
    window.open(tweetUrl, '_blank');
  };

  return (
    <section className="section-padding" style={{ background: 'var(--bg-pure)', borderBottom: '1px solid rgba(19, 78, 58, 0.05)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
            {t.socialHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            {t.socialSubheading}
          </p>
        </div>

        {/* Posts Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2.5rem'
        }} className="social-posts-grid">
          {posts.map((post, idx) => (
            <div 
              key={post.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                border: '1px solid rgba(0,0,0,0.06)',
                padding: '2.5rem',
                background: 'var(--bg-cream)',
                position: 'relative'
              }}
            >
              {/* Card Header resembling social profile */}
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'var(--primary-deep)',
                  color: 'var(--accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {post.emoji}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary-deep)' }}>
                      {t.portalTitle} Gram Panchayat
                    </h4>
                    <span style={{
                      background: 'var(--primary-green)',
                      color: 'white',
                      fontSize: '0.65rem',
                      padding: '0.1rem 0.4rem',
                      borderRadius: 'var(--radius-full)',
                      fontWeight: 700
                    }}>
                      Verified
                    </span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>@suryapuravikas • {post.date}</p>
                </div>
              </div>

              {/* Card Post Content */}
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary-deep)', marginBottom: '0.5rem' }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-dark)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                  {post.text}
                </p>
                <p style={{ color: 'var(--primary-glow)', fontSize: '0.88rem', fontWeight: 600 }}>
                  {post.hashtag}
                </p>
              </div>

              {/* Social Stats */}
              <div style={{
                display: 'flex',
                gap: '1.5rem',
                borderTop: '1px solid rgba(0,0,0,0.05)',
                borderBottom: '1px solid rgba(0,0,0,0.05)',
                padding: '0.75rem 0',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                fontWeight: 600
              }}>
                <span>❤️ {post.likes} Likes</span>
                <span>🔄 {post.shares} Retweets</span>
              </div>

              {/* Actions panel */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button 
                  onClick={() => handleCopy(post.text, post.hashtag, idx)}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.5rem 1.25rem',
                    fontSize: '0.85rem',
                    borderRadius: 'var(--radius-full)',
                    background: copiedIdx === idx ? 'var(--primary-light)' : 'transparent',
                    borderColor: copiedIdx === idx ? 'var(--primary-green)' : 'rgba(19, 78, 58, 0.3)'
                  }}
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check size={16} style={{ color: 'var(--primary-green)' }} />
                      <span>{t.postCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>{t.btnCopyPost}</span>
                    </>
                  )}
                </button>

                <button 
                  onClick={() => handleShareTwitter(post.text, post.hashtag)}
                  className="btn btn-primary"
                  style={{
                    padding: '0.5rem 1.25rem',
                    fontSize: '0.85rem',
                    borderRadius: 'var(--radius-full)',
                    background: '#1d9bf0', // Official Twitter blue
                    color: 'white',
                    border: 'none'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#1a8cd8'}
                  onMouseLeave={(e) => e.target.style.background = '#1d9bf0'}
                >
                  <TwitterIcon size={16} />
                  <span>{t.btnShareTwitter}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .social-posts-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
