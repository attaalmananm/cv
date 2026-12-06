import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { c, lang, toggle } = useLanguage();

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <NavLink to="/">{c.nav.logo}</NavLink>
        </div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
              {c.nav.home}
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : ''}>
              {c.nav.projects}
            </NavLink>
          </li>
          <li>
            <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="whatsapp-link">{c.nav.whatsapp}</a>
          </li>
          <li>
            <a href="tel:+966598089498" className="contact-link">{c.nav.call}</a>
          </li>
          <li>
            <button type="button" className="lang-toggle" onClick={toggle} aria-label={lang === 'ar' ? 'EN - Switch to English' : 'ع - التبديل إلى العربية'}>
              {c.nav.toggle}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
