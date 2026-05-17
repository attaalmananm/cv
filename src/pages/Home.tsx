import React from 'react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import './About.css';

const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          
          <div className="about-grid">
            <div className="about-card">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Personal Information</h3>
              <div className="info-item">
                <span className="info-label">Nationality:</span>
                <span>Sudanese</span>
              </div>
              <div className="info-item">
                <span className="info-label">Age:</span>
                <span>27 years</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location:</span>
                <span>Eastern Province - Khafji</span>
              </div>
              <div className="info-item">
                <span className="info-label">Education:</span>
                <span>Bachelor of Accounting - Wad Medani Ahlia University</span>
              </div>
              <p style={{ marginTop: '1.5rem', lineHeight: '1.8' }}>
                Expert in modern technologies, with special skills in data analysis using Microsoft Excel and efficient management of technical systems. Passionate about Artificial Intelligence and leveraging its tools to boost productivity.
              </p>
            </div>

            <div className="about-card">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Professional Experience</h3>
              <div className="experience-list">
                <div className="experience-item">
                  <span className="exp-title">Accountant</span>
                  <span className="exp-company">Winter Khafji</span>
                  <p className="exp-desc">Experience in accounting management, financial monitoring, and organizing revenues and expenses with high precision.</p>
                </div>
                <div className="experience-item">
                  <span className="exp-title">Sales Representative</span>
                  <span className="exp-company">Taj Arabia Ready Mix Concrete Factory</span>
                  <p className="exp-desc">Direct interaction with customers, preparing professional price offers, and following up on sales and collection processes.</p>
                </div>
                <div className="experience-item">
                  <span className="exp-title">Cashier & Digital Marketing Officer</span>
                  <p className="exp-desc">Managing digital accounts, creating marketing content to increase engagement, and effectively following up on customer service.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Technical Skills & Expertise</h2>
          <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
            <div className="skill-card" style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>Data Analysis</h3>
              <p>Microsoft Excel (Advanced Level)</p>
            </div>
            <div className="skill-card" style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>Office Work</h3>
              <p>Full Microsoft Office Suite</p>
            </div>
            <div className="skill-card" style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>Artificial Intelligence</h3>
              <p>Using AI tools to increase productivity</p>
            </div>
            <div className="skill-card" style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>Technical Support</h3>
              <p>Installation and maintenance of operating systems</p>
            </div>
            <div className="skill-card" style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>Accounting</h3>
              <p>Account management and financial auditing</p>
            </div>
            <div className="skill-card" style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>Personal Traits</h3>
              <p>Fast learner and organized worker</p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
};

export default Home;
