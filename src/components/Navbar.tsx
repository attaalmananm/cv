import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <NavLink to="/">My Portfolio</NavLink>
        </div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : ''}>
              Projects
            </NavLink>
          </li>
          <li>
            <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="whatsapp-link">WhatsApp</a>
          </li>
          <li>
            <a href="tel:+966598089498" className="contact-link">Contact Me</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
