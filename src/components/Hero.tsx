import React from 'react';
import './Hero.css';
import profileImg from '../assets/profile.jpg';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>مرحباً، أنا عطاالمنان</h1>
          <p className="subtitle">محاسب | خبير تقني ومتخصص في أدوات الذكاء الاصطناعي</p>
          <p className="description">
            أجمع بين دقة المحاسبة وكفاءة التقنيات الحديثة والذكاء الاصطناعي لتطوير حلول ذكية ومبتكرة.
          </p>
          <div className="hero-btns">
            <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">واتساب</a>
            <a href="tel:+966598089498" className="btn btn-outline">اتصل الآن</a>
          </div>
        </div>
        <div className="hero-image">
          <img src={profileImg} alt="عطاالمنان محمد أحمد" className="profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
