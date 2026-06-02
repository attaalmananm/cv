import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm: React.FC = () => {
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
        <h2 className="section-title">تواصل معي</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>معلومات الاتصال</h3>
            <p>لا تتردد في التواصل معي للعمل المشترك أو للاستفسارات! سأقوم بالرد عليك في أقرب وقت ممكن.</p>
            <ul className="contact-details">
              <li>
                <span className="icon">📧</span>
                <div>
                  <strong>البريد الإلكتروني</strong>
                  <p>attaalmanansmc@gmail.com</p>
                </div>
              </li>
              <li>
                <span className="icon">📱</span>
                <div>
                  <strong>الهاتف</strong>
                  <p>0598089498</p>
                </div>
              </li>
              <li>
                <span className="icon">📍</span>
                <div>
                  <strong>الموقع</strong>
                  <p>المنطقة الشرقية - الخفجي</p>
                </div>
              </li>
            </ul>
            <div className="whatsapp-box">
              <p>للتواصل السريع عبر واتساب:</p>
              <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                فتح دردشة واتساب
              </a>
            </div>
          </div>

          <div className="form-wrapper">
            {status === 'SUCCESS' ? (
              <div className="submission-success">
                <div className="success-icon">✓</div>
                <h3>شكراً لك!</h3>
                <p>تم إرسال رسالتك بنجاح. سأتواصل معك قريباً.</p>
                <button onClick={() => setStatus('IDLE')} className="btn btn-outline">إرسال رسالة أخرى</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">الاسم</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder="أدخل اسمك الكريم" 
                    required 
                    disabled={status === 'SUBMITTING'}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">البريد الإلكتروني</label>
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
                  <label htmlFor="message">الرسالة</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={5} 
                    placeholder="كيف يمكنني مساعدتك؟" 
                    required 
                    disabled={status === 'SUBMITTING'}
                  ></textarea>
                </div>
                
                {status === 'ERROR' && (
                  <p className="error-message">عذراً، حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى أو الاتصال بي مباشرة.</p>
                )}

                <button 
                  type="submit" 
                  className={`btn ${status === 'SUBMITTING' ? 'btn-loading' : ''}`}
                  disabled={status === 'SUBMITTING'}
                >
                  {status === 'SUBMITTING' ? 'جاري الإرسال...' : 'إرسال الرسالة'}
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
