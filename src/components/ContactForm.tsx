import React from 'react';
import './ContactForm.css';

const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">تواصل معي</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>معلومات الاتصال</h3>
            <p>لا تتردد في التواصل معي للعمل المشترك أو للاستفسارات!</p>
            <ul>
              <li><strong>البريد الإلكتروني:</strong> attaalmanansmc@gmail.com</li>
              <li><strong>الهاتف:</strong> 0598089498</li>
              <li><strong>الموقع:</strong> المنطقة الشرقية - الخفجي</li>
            </ul>
          </div>
          <form 
            action="https://formspree.io/f/xykobgpj" 
            method="POST"
            className="contact-form"
          >
            <div className="form-group">
              <label htmlFor="name">الاسم</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">البريد الإلكتروني</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">الرسالة</label>
              <textarea id="message" name="message" rows={5} required></textarea>
            </div>
            <button type="submit" className="btn">إرسال الرسالة</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
