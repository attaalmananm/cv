import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './ContactForm.css';

const ContactForm: React.FC = () => {
  const { c } = useLanguage();
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xykobgpj', {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      setStatus('ERROR');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">{c.contact.sectionTitle}</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>{c.contact.infoTitle}</h3>
            <p>{c.contact.infoText}</p>
            <ul className="contact-details">
              <li>
                <span className="icon">📧</span>
                <div>
                  <strong>{c.contact.email}</strong>
                  <p dir="ltr">attaalmanansmc@gmail.com</p>
                </div>
              </li>
              <li>
                <span className="icon">📱</span>
                <div>
                  <strong>{c.contact.phone}</strong>
                  <p dir="ltr">+966 59 808 9498</p>
                </div>
              </li>
              <li>
                <span className="icon">📍</span>
                <div>
                  <strong>{c.contact.location}</strong>
                  <p>{c.contact.locationValue}</p>
                </div>
              </li>
            </ul>
            <div className="whatsapp-box">
              <p>{c.contact.whatsappCta}</p>
              <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                {c.contact.whatsappBtn}
              </a>
            </div>
          </div>

          <div className="form-wrapper">
            {status === 'SUCCESS' ? (
              <div className="submission-success">
                <div className="success-icon">✓</div>
                <h3>{c.contact.successTitle}</h3>
                <p>{c.contact.successText}</p>
                <button onClick={() => setStatus('IDLE')} className="btn btn-outline">{c.contact.sendAnother}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">{c.contact.nameLabel}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder={c.contact.namePlaceholder}
                    required
                    disabled={status === 'SUBMITTING'}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">{c.contact.emailLabel}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="example@mail.com"
                    required
                    disabled={status === 'SUBMITTING'}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">{c.contact.messageLabel}</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={c.contact.messagePlaceholder}
                    required
                    disabled={status === 'SUBMITTING'}
                  ></textarea>
                </div>

                {status === 'ERROR' && (
                  <p className="error-message">{c.contact.errorText}</p>
                )}

                <button
                  type="submit"
                  className={`btn ${status === 'SUBMITTING' ? 'btn-loading' : ''}`}
                  disabled={status === 'SUBMITTING'}
                >
                  {status === 'SUBMITTING' ? c.contact.sending : c.contact.send}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
