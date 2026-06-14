import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Pillars from './components/Pillars';
import FarmerSection from './components/FarmerSection';
import EducationSection from './components/EducationSection';
import PanchayatDashboard from './components/PanchayatDashboard';
import DigitalIdentityPortal from './components/DigitalIdentityPortal';
import SocialMediaPosts from './components/SocialMediaPosts';
import Testimonials from './components/Testimonials';
import FeedbackForm from './components/FeedbackForm';
import Footer from './components/Footer';

import { translations } from './translations';

function App() {
  const [lang, setLang] = useState('hi'); // Defaulting to Hindi as in the premium mockup
  const t = translations[lang];

  return (
    <>
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <Pillars t={t} />
        <FarmerSection t={t} />
        <EducationSection t={t} />
        <PanchayatDashboard t={t} />
        <DigitalIdentityPortal t={t} />
        <SocialMediaPosts t={t} />
        <Testimonials t={t} />
        <FeedbackForm t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}

export default App;
