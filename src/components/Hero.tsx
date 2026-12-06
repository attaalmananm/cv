import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './Hero.css';
import profileImg from '../assets/profile.webp';

const Hero: React.FC = () => {
  const { c } = useLanguage();

  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>{c.hero.title}</h1>
          <p className="subtitle">{c.hero.subtitle}</p>
          <p className="description">{c.hero.description}</p>
          <div className="hero-btns">
            <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">{c.hero.whatsapp}</a>
            <a href="tel:+966598089498" className="btn btn-outline">{c.hero.call}</a>
          </div>
        </div>
        <div className="hero-image">
          <img src={profileImg} alt={c.meta.jsonldName} className="profile-img" width={800} height={1067} fetchPriority="high" decoding="async" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
