import React from 'react';
import Hero from '../components/Hero';
import Section from '../components/Section';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      
      {/* Story Feature */}
      <Section 
        title="Baking with Passion Since 1994" 
        text="Our journey began in the heart of New York City with a simple philosophy: combine high-quality flour, pure water, natural starters, and traditional techniques. Every single loaf is hand-shaped and stone-baked daily."
        image="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
      />

      {/* Grid Highlights Showcase */}
      <section className="home-showcase">
        <div className="showcase-header" data-aos="fade-up">
          <h2>Our Daily Masterpieces</h2>
          <p>Hand-crafted selections available hot right out of our brick ovens.</p>
        </div>
        
        <div className="showcase-grid">
          <div className="showcase-card" data-aos="fade-up" data-aos-delay="100">
            <img src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=500&q=80" alt="Sourdough" />
            <h3>Signature Sourdough</h3>
            <p>Naturally fermented for 36 hours for a perfect chewy texture and deep aroma.</p>
          </div>
          <div className="showcase-card" data-aos="fade-up" data-aos-delay="200">
            <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80" alt="Croissants" />
            <h3>Buttery Croissants</h3>
            <p>Flaky, light layers made with 100% premium French-style cultured butter.</p>
          </div>
          <div className="showcase-card" data-aos="fade-up" data-aos-delay="300">
            <img src="https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=500&q=80" alt="Pastries" />
            <h3>Artisan Pastries</h3>
            <p>Infused with fresh seasonal fruits and house-made vanilla pastry creams.</p>
          </div>
        </div>
      </section>

      {/* Interactive Reverse Row Segment */}
      <Section 
        title="Sourced Privately & Locally" 
        text="We partner directly with organic family farms upstate to mill grains specifically tailored for our hydration formulas. No preservatives, no additives—just authentic nourishment."
        image="https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80"
        reverse={true}
      />
    </div>
  );
};

export default Home;