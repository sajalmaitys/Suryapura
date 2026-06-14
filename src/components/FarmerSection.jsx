import React, { useState } from 'react';
import { CloudSun, Sprout, ArrowUpRight, ArrowDownRight, Award, ChevronRight } from 'lucide-react';

export default function FarmerSection({ t }) {
  const [selectedCrop, setSelectedCrop] = useState('wheat');
  const [weatherSearch, setWeatherSearch] = useState('');
  const [customWeather, setCustomWeather] = useState(null);

  const marketRates = [
    { name: t.mandiCrop === 'Crop' ? 'Basmati Rice' : 'धान (बासमती)', rate: '₹4,200', change: '+₹120', up: true },
    { name: t.mandiCrop === 'Crop' ? 'Wheat (Premium)' : 'गेहूं (प्रीमियम)', rate: '₹2,650', change: '-₹30', up: false },
    { name: t.mandiCrop === 'Crop' ? 'Mustard Seed' : 'सरसों बीज', rate: '₹5,800', change: '+₹250', up: true },
    { name: t.mandiCrop === 'Crop' ? 'Sugarcane' : 'गन्ना (प्रति क्विंटल)', rate: '₹390', change: '0', up: null },
  ];

  const cropDetails = {
    rice: {
      name: t.mandiCrop === 'Crop' ? 'Rice (Kharif)' : 'धान (खरीफ)',
      soil: 'Clayey or clay loam',
      water: 'High requirement, keep 2-5cm standing water during transplantation',
      pest: 'Use neem seed kernel extract for blast prevention'
    },
    wheat: {
      name: t.mandiCrop === 'Crop' ? 'Wheat (Rabi)' : 'गेहूं (रबी)',
      soil: 'Well-drained loamy soil',
      water: 'Moderate watering. Critical stages: Crown Root Initiation (CRI) and Flowering',
      pest: 'Keep a lookout for yellow rust, apply Propiconazole if spotted'
    },
    pulses: {
      name: t.mandiCrop === 'Crop' ? 'Pulses / Lentils' : 'दलहन / दालें',
      soil: 'Sandy loam or well-drained soil',
      water: 'Low water requirement, extremely drought-resistant',
      pest: 'Treat seeds with Rhizobium culture to fix nitrogen naturally'
    }
  };

  const handleWeatherSearch = (e) => {
    e.preventDefault();
    if (!weatherSearch.trim()) return;
    
    // Simulate query
    const score = weatherSearch.length % 3;
    if (score === 0) {
      setCustomWeather({
        temp: "34°C",
        condition: t.langLabel === 'हिंदी' ? "आंशिक रूप से बादल / बुवाई के लिए अनुकूल" : "Partly Cloudy / Favorable for Sowing",
        humidity: "70%",
        wind: "10 km/h"
      });
    } else if (score === 1) {
      setCustomWeather({
        temp: "29°C",
        condition: t.langLabel === 'हिंदी' ? "हल्की बारिश की संभावना / सिंचाई रोकें" : "Light Rain Expected / Delay Irrigation",
        humidity: "85%",
        wind: "15 km/h"
      });
    } else {
      setCustomWeather({
        temp: "31°C",
        condition: t.langLabel === 'हिंदी' ? "साफ मौसम / कीटनाशक छिड़काव के लिए उत्तम" : "Sunny / Perfect for Spraying Pesticides",
        humidity: "55%",
        wind: "8 km/h"
      });
    }
  };

  return (
    <section id="farmers" className="section-padding" style={{ background: 'var(--bg-pure)', borderBottom: '1px solid rgba(19, 78, 58, 0.05)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
            {t.farmerHeading}
            <div style={{ width: '60px', height: '4px', background: 'var(--accent-gold)', margin: '0.5rem auto 0', borderRadius: '2px' }} />
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            {t.farmerSubheading}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '2.5rem',
          alignItems: 'stretch'
        }} className="farmers-grid-layout">
          
          {/* Left Side: Weather and Crop Advisory */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Weather Widget */}
            <div className="card" style={{
              background: 'linear-gradient(135deg, var(--primary-deep) 0%, var(--primary-green) 100%)',
              color: 'white',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.3rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CloudSun /> {t.weatherWidgetTitle}
                  </h3>
                  <p style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '0.85rem' }}>Live micro-climate tracking</p>
                </div>
                
                {/* Weather Search */}
                <form onSubmit={handleWeatherSearch} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input 
                    type="text" 
                    placeholder={t.langLabel === 'हिंदी' ? "अपना क्षेत्र लिखें..." : "Search region..."} 
                    value={weatherSearch}
                    onChange={(e) => setWeatherSearch(e.target.value)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      padding: '0.4rem 0.8rem',
                      borderRadius: 'var(--radius-sm)',
                      color: 'white',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  />
                  <button type="submit" className="btn btn-accent" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
                    Go
                  </button>
                </form>
              </div>

              {/* Weather info */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--accent-gold)', lineHeight: 1 }}>
                  {customWeather ? customWeather.temp : t.weatherTemp}
                </span>
                <div>
                  <p style={{ fontSize: '1.15rem', fontWeight: 700, color: 'white' }}>
                    {customWeather ? customWeather.condition : t.weatherCondition}
                  </p>
                  <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.25rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                    <span>{customWeather ? `Humidity: ${customWeather.humidity}` : t.weatherHumidity}</span>
                    <span>{customWeather ? `Wind: ${customWeather.wind}` : t.weatherWind}</span>
                  </div>
                </div>
              </div>

              {customWeather && (
                <button 
                  onClick={() => setCustomWeather(null)}
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '15px',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--accent-gold)',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    textDecoration: 'underline'
                  }}
                >
                  Reset Local
                </button>
              )}
            </div>

            {/* Crop Advisory */}
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-deep)' }}>
                <Sprout style={{ color: 'var(--primary-green)' }} /> {t.cropAdvisoryTitle}
              </h3>
              
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {Object.keys(cropDetails).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCrop(key)}
                    style={{
                      padding: '0.5rem 1.25rem',
                      borderRadius: 'var(--radius-full)',
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      transition: 'var(--transition-smooth)',
                      backgroundColor: selectedCrop === key ? 'var(--primary-green)' : 'var(--primary-light)',
                      color: selectedCrop === key ? 'white' : 'var(--primary-deep)'
                    }}
                  >
                    {cropDetails[key].name}
                  </button>
                ))}
              </div>

              {/* Crop detailed specs */}
              <div style={{
                background: 'var(--bg-cream)',
                border: '1px solid rgba(19, 78, 58, 0.08)',
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)'
              }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-deep)', marginBottom: '0.75rem', fontWeight: 700 }}>
                  🌾 {cropDetails[selectedCrop].name} Sowing Guidelines:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <p><strong>Soil Type:</strong> {cropDetails[selectedCrop].soil}</p>
                  <p><strong>Water Advisory:</strong> {cropDetails[selectedCrop].water}</p>
                  <p><strong>Pest/Disease Control:</strong> {cropDetails[selectedCrop].pest}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Market Rates & Subsidies */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Market Prices */}
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--primary-deep)' }}>
                📈 {t.marketPriceTitle}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1.5fr 1fr 1fr',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                  paddingBottom: '0.5rem'
                }}>
                  <span>{t.mandiCrop}</span>
                  <span>{t.mandiPrice}</span>
                  <span style={{ textAlign: 'right' }}>{t.mandiTrend}</span>
                </div>

                {marketRates.map((crop, idx) => (
                  <div 
                    key={idx}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.5fr 1fr 1fr',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      alignItems: 'center',
                      padding: '0.4rem 0'
                    }}
                  >
                    <span style={{ fontWeight: 600, color: 'var(--primary-deep)' }}>{crop.name}</span>
                    <span style={{ color: 'var(--text-dark)' }}>{crop.rate}</span>
                    <span style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '0.2rem',
                      fontWeight: 700,
                      color: crop.up === true ? '#0f5132' : crop.up === false ? '#b02a37' : 'var(--text-muted)'
                    }}>
                      {crop.up === true ? <ArrowUpRight size={16} /> : crop.up === false ? <ArrowDownRight size={16} /> : null}
                      {crop.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsidies */}
            <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-deep)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award style={{ color: 'var(--accent-gold-dark)' }} /> {t.subsidyTitle}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '1rem' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-deep)' }}>{t.subsidy1Name}</h4>
                  <p style={{ fontSize: '0.85rem' }}>{t.subsidy1Desc}</p>
                </div>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '1rem' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-deep)' }}>{t.subsidy2Name}</h4>
                  <p style={{ fontSize: '0.85rem' }}>{t.subsidy2Desc}</p>
                </div>
              </div>

              <a 
                href="#digital-services" 
                className="btn btn-primary" 
                style={{
                  marginTop: '0.5rem',
                  fontSize: '0.9rem',
                  padding: '0.6rem 1.25rem',
                  alignSelf: 'flex-start'
                }}
              >
                {t.btnApplyNow} <ChevronRight size={16} />
              </a>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .farmers-grid-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
