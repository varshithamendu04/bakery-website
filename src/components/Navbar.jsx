import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">Breads Bakery</Link>
      </div>
      
      {/* Menu Links Layer */}
      <div className={`nav-links ${isOpen ? 'active' : ''}`}>
        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
        
        {/* Dropdown Menu Option */}
        <div className="dropdown">
          <button className="dropbtn">Our Offerings ▼</button>
          <div className="dropdown-content">
            <Link to="/bakery" onClick={() => setIsOpen(false)}>Bakery</Link>
            <Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
          </div>
        </div>

        <Link to="/blog" onClick={() => setIsOpen(false)}>Blog</Link>
        <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
      </div>

      {/* Hamburger Toggle Action Icon */}
      <div className={`hamburger ${isOpen ? 'toggle' : ''}`} onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
};

export default Navbar;