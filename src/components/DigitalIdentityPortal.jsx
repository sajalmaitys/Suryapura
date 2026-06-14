import React, { useState } from 'react';
import { Fingerprint, FileCheck, Loader, ShieldCheck, RefreshCw } from 'lucide-react';

export default function DigitalIdentityPortal({ t }) {
  const [name, setName] = useState('');
  const [aadhar, setAadhar] = useState('');
  const [certType, setCertType] = useState('birth');
  const [isLoading, setIsLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg(t.langLabel === 'हिंदी' ? 'कृपया अपना पूरा नाम दर्ज करें' : 'Please enter your full name');
      return;
    }
    const cleanAadhar = aadhar.replace(/\s+/g, '');
    if (cleanAadhar.length !== 12 || isNaN(Number(cleanAadhar))) {
      setErrorMsg(t.langLabel === 'हिंदी' ? 'कृपया एक वैध १२-अंकीय आधार संख्या दर्ज करें' : 'Please enter a valid 12-digit Aadhaar number');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const randId = Math.floor(1000 + Math.random() * 9000);
      const docNames = {
        birth: t.idCertBirth,
        income: t.idCertIncome,
        farmer: t.idCertFarmerCard,
        land: t.idCertLandRecord
      };
      setReceipt({
        appNo: `SURY-2026-${randId}`,
        name: name,
        aadhar: `XXXX-XXXX-${cleanAadhar.slice(-4)}`,
        docType: docNames[certType] || certType,
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()
      });
    }, 1500);
  };

  const handleReset = () => {
    setName('');
    setAadhar('');
    setCertType('birth');
    setReceipt(null);
    setErrorMsg('');
  };

  return (
    <section id="digital-services" className="section-padding" style={{ background: 'var(--bg-cream)', borderBottom: '1px solid rgba(19, 78, 58, 0.05)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
            {t.digitalIdHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            {t.digitalIdSubheading}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '3rem',
          alignItems: 'center'
        }} className="digital-portal-grid">
          
          {/* Left: Info card with trust/security indicators */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="card animate-fade-in" style={{
              background: 'linear-gradient(135deg, var(--primary-deep) 0%, var(--primary-green) 100%)',
              color: 'white',
              padding: '2.5rem'
            }}>
              <div style={{
                background: 'var(--accent-gold-light)',
                color: 'var(--primary-deep)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                <Fingerprint size={32} />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '0.75rem' }}>
                Secure Digital Identity
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                {t.langLabel === 'हिंदी' ? 'यह पोर्टल सीधे भारतीय विशिष्ट पहचान प्राधिकरण (Aadhaar API Sandbox) से जुड़ा हुआ है। आपकी व्यक्तिगत जानकारी पूरी तरह से एन्क्रिप्टेड है और केवल प्रमाण पत्र सत्यापन के लिए उपयोग की जाती है।' : 'Our portal integrates with secure citizen authentication models. Aadhaar checks are processed in a highly secure environment, and data remains encrypted. Submissions go straight to the Panchayat Secretary.'}
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--accent-gold)' }}>
                <ShieldCheck size={18} />
                <span>SSL Encrypted | Aadhaar KYC Sandbox Secure</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Application form or receipt card */}
          <div className="card" style={{ padding: '2.5rem', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {!receipt ? (
              <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--primary-deep)', marginBottom: '0.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem' }}>
                  📝 {t.idFormHeading}
                </h3>

                {errorMsg && (
                  <div style={{
                    background: '#f8d7da',
                    color: '#842029',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    border: '1px solid #f5c2c7'
                  }}>
                    ⚠ {errorMsg}
                  </div>
                )}

                {/* Name */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-deep)' }}>
                    {t.langLabel === 'हिंदी' ? 'पूरा नाम' : 'Full Name'}
                  </label>
                  <input 
                    type="text" 
                    placeholder={t.idPlaceholderName}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid rgba(0, 0, 0, 0.15)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                {/* Aadhaar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-deep)' }}>
                    {t.langLabel === 'हिंदी' ? 'आधार संख्या (१२ अंक)' : 'Aadhaar Number (12 digits)'}
                  </label>
                  <input 
                    type="text" 
                    maxLength={14}
                    placeholder="XXXX XXXX XXXX"
                    value={aadhar}
                    onChange={(e) => {
                      // Simple formatting to add space every 4 digits
                      const val = e.target.value.replace(/\D/g, '');
                      const matches = val.match(/\d{1,4}/g);
                      setAadhar(matches ? matches.join(' ') : '');
                    }}
                    disabled={isLoading}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid rgba(0, 0, 0, 0.15)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      letterSpacing: '1px'
                    }}
                  />
                </div>

                {/* Certificate Type */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-deep)' }}>
                    {t.idSelectCertificate}
                  </label>
                  <select 
                    value={certType}
                    onChange={(e) => setCertType(e.target.value)}
                    disabled={isLoading}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid rgba(0, 0, 0, 0.15)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      background: 'white'
                    }}
                  >
                    <option value="birth">{t.idCertBirth}</option>
                    <option value="income">{t.idCertIncome}</option>
                    <option value="farmer">{t.idCertFarmerCard}</option>
                    <option value="land">{t.idCertLandRecord}</option>
                  </select>
                </div>

                {/* Submit button */}
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={isLoading}
                  style={{
                    padding: '0.85rem',
                    fontSize: '1rem',
                    marginTop: '0.5rem',
                    justifyContent: 'center',
                    cursor: isLoading ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isLoading ? (
                    <>
                      <Loader className="animate-spin" size={20} style={{ animation: 'spin 1s linear infinite' }} />
                      {t.langLabel === 'हिंदी' ? 'प्रसंस्करण जारी है...' : 'Processing Secure Application...'}
                    </>
                  ) : (
                    <>
                      <FileCheck size={20} />
                      {t.btnSubmitRequest}
                    </>
                  )}
                </button>
              </form>
            ) : (
              // Receipt view
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center' }}>
                <div style={{
                  background: 'rgba(15, 81, 50, 0.08)',
                  color: '#0f5132',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontWeight: 700
                }}>
                  <ShieldCheck size={24} /> {t.requestSuccessTitle}
                </div>

                <div style={{
                  background: 'var(--bg-cream)',
                  border: '1px dashed rgba(197, 168, 128, 0.6)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{t.requestReceiptNo}</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--primary-deep)' }}>{receipt.appNo}</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t.langLabel === 'हिंदी' ? 'आवेदक का नाम:' : 'Applicant Name:'}</p>
                    <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark)' }}>{receipt.name}</p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Aadhaar Number:</p>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-dark)' }}>{receipt.aadhar}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t.langLabel === 'हिंदी' ? 'सेवा प्रकार:' : 'Service Type:'}</p>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-dark)' }}>{receipt.docType}</p>
                    </div>
                  </div>
                  <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '0.4rem' }}>
                    <p style={{ fontSize: '0.8rem', color: '#0f5132', fontWeight: 700 }}>
                      ✅ Estimated Issue Date: On or before {receipt.date}
                    </p>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {t.requestTrackingText}
                </p>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button 
                    onClick={handleReset} 
                    className="btn btn-secondary" 
                    style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                  >
                    <RefreshCw size={16} /> {t.btnNewRequest}
                  </button>
                  <button 
                    onClick={() => alert(t.langLabel === 'हिंदी' ? 'रसीद पीडीएफ में डाउनलोड की जा रही है...' : 'Downloading receipt in PDF format...')}
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                  >
                    Download Receipt PDF
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .digital-portal-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
