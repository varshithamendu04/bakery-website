import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content" data-aos="fade-up">
        <h1>Freshly Baked Every Day</h1>
        <p>Experience the finest artisanal breads and pastries in NYC.</p>
        <Link to="/shop" className="btn-primary">Shop Now</Link>
      </div>
    </section>
  );
};

export default Hero;