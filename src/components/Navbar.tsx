import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <NavLink to="/">معرض أعمالي</NavLink>
        </div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
              الرئيسية
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : ''}>
              مشاريعي
            </NavLink>
          </li>
          <li>
            <a href="https://wa.me/966598089498" target="_blank" rel="noopener noreferrer" className="whatsapp-link">واتساب</a>
          </li>
          <li>
            <a href="tel:+966598089498" className="contact-link">اتصل بي</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
