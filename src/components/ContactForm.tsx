import React from 'react';
import './ContactForm.css';

const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>Feel free to reach out for collaboration or inquiries!</p>
            <ul>
              <li><strong>Email:</strong> attaalmanansmc@gmail.com</li>
              <li><strong>Phone:</strong> 0598089498</li>
              <li><strong>Location:</strong> Eastern Province - Khafji</li>
            </ul>
          </div>
          <form 
            action="https://formspree.io/f/xykobgpj" 
            method="POST"
            className="contact-form"
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} required></textarea>
            </div>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
