import React, { useState } from 'react';
import { Send, Loader, CheckCircle2 } from 'lucide-react';

export default function FeedbackForm({ t }) {
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [trackId, setTrackId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim() || !contact.trim()) {
      alert(t.langLabel === 'हिंदी' ? 'कृपया सभी फ़ील्ड भरें' : 'Please fill out all fields');
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSuccess(true);
      const randId = Math.floor(1000 + Math.random() * 9000);
      setTrackId(`GRV-2026-${randId}`);
      
      // Save locally to simulate Panchayat database storage
      const existing = JSON.parse(localStorage.getItem('suryapura_feedback') || '[]');
      existing.push({
        id: `GRV-2026-${randId}`,
        message,
        contact,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('suryapura_feedback', JSON.stringify(existing));
    }, 1200);
  };

  const handleReset = () => {
    setMessage('');
    setContact('');
    setSuccess(false);
    setTrackId('');
  };

  return (
    <section id="feedback" className="section-padding" style={{ background: 'var(--bg-pure)', borderBottom: '1px solid rgba(19, 78, 58, 0.05)' }}>
      <div className="container" style={{ maxWidth: '680px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
            {t.feedbackTitle}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)' }}>
            {t.feedbackSub}
          </p>
        </div>

        {/* Form Box */}
        <div className="card" style={{ padding: '2.5rem', boxShadow: 'var(--shadow-md)', border: '1px solid rgba(0,0,0,0.06)' }}>
          {!success ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-deep)' }}>
                  {t.langLabel === 'हिंदी' ? 'संदेश / शिकायत विवरण' : 'Message / Grievance Details'}
                </label>
                <textarea 
                  rows={5}
                  placeholder={t.feedPlaceholderMsg}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isSending}
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(0, 0, 0, 0.15)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    resize: 'vertical'
                  }}
                />
              </div>

              {/* Contact Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-deep)' }}>
                  {t.langLabel === 'हिंदी' ? 'संपर्क विवरणी (ईमेल या फोन)' : 'Contact Reference (Email or Phone Number)'}
                </label>
                <input 
                  type="text"
                  placeholder={t.feedPlaceholderEmail}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  disabled={isSending}
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(0, 0, 0, 0.15)',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Submit */}
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSending}
                style={{
                  padding: '0.85rem',
                  fontSize: '1rem',
                  justifyContent: 'center',
                  cursor: isSending ? 'not-allowed' : 'pointer'
                }}
              >
                {isSending ? (
                  <>
                    <Loader className="animate-spin" size={18} style={{ animation: 'spin 1s linear infinite' }} />
                    {t.langLabel === 'हिंदी' ? 'संदेश भेजा जा रहा है...' : 'Sending Message...'}
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    {t.btnSendFeedback}
                  </>
                )}
              </button>

            </form>
          ) : (
            // Success State
            <div className="animate-fade-in" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '1rem 0' }}>
              <div style={{ display: 'flex', justifyContent: 'center', color: '#0f5132' }}>
                <CheckCircle2 size={56} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.4rem', color: '#0f5132', fontWeight: 800, marginBottom: '0.5rem' }}>
                  {t.langLabel === 'हिंदी' ? 'शिकायत सफलता पूर्वक दर्ज हुई!' : 'Grievance Registered Successfully!'}
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-dark)' }}>
                  {t.feedSuccess} <strong style={{ color: 'var(--primary-deep)', fontSize: '1.05rem' }}>{trackId}</strong>
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  {t.langLabel === 'हिंदी' ? 'शिकायत निवारण अधिकारी २४ घंटे के भीतर आपसे संपर्क करेंगे।' : 'Our grievance officer will review the case and contact you within 24 hours.'}
                </p>
              </div>

              <button 
                onClick={handleReset} 
                className="btn btn-secondary" 
                style={{
                  alignSelf: 'center',
                  padding: '0.5rem 1.5rem',
                  fontSize: '0.88rem'
                }}
              >
                {t.langLabel === 'हिंदी' ? 'दूसरा संदेश भेजें' : 'Send Another Message'}
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
