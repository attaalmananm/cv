import React from 'react';
import './Hero.css';
import profileImg from '../assets/profile.jpg';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>Hi, I'm Attaalmanan</h1>
          <p className="subtitle">Accountant | Technical Expert & AI Tools Specialist</p>
          <p className="description">
            I combine accounting precision with the efficiency of modern technologies and AI to develop smart and innovative solutions.
          </p>
          <div className="hero-btns">
            <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">WhatsApp</a>
            <a href="tel:+966598089498" className="btn btn-outline">Call Now</a>
          </div>
        </div>
        <div className="hero-image">
          <img src={profileImg} alt="Attaalmanan Mohammed Ahmed" className="profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
