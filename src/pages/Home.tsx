import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import { useLanguage } from '../i18n/LanguageContext';
import './About.css';

const Home: React.FC = () => {
  const { c } = useLanguage();

  useEffect(() => {
    document.title = c.titles.home;
  }, [c]);

  return (
    <main>
      <Hero />

      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">{c.about.sectionTitle}</h2>

          <div className="about-grid">
            <div className="about-card">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>{c.about.personalInfo}</h3>
              <div className="info-item">
                <span className="info-label">{c.about.nationality}</span>
                <span>{c.about.nationalityValue}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{c.about.age}</span>
                <span>{c.about.ageValue}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{c.about.location}</span>
                <span>{c.about.locationValue}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{c.about.education}</span>
                <span>{c.about.educationValue}</span>
              </div>
              <p style={{ marginTop: '1.5rem', lineHeight: '1.8' }}>
                {c.about.bio}
              </p>
            </div>

            <div className="about-card">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>{c.about.experience}</h3>
              <div className="experience-list">
                {c.about.jobs.map((job, i) => (
                  <div className="experience-item" key={i}>
                    <span className="exp-title">{job.title}</span>
                    {job.company && <span className="exp-company">{job.company}</span>}
                    <p className="exp-desc">{job.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">{c.skills.sectionTitle}</h2>
          <div className="skills-grid">
            {c.skills.items.map((s, i) => (
              <div className="skill-card" key={i}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
};

export default Home;
