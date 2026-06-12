import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-hero-banner" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=80')"}}>
        <h1 data-aos="zoom-in">Our Heritage</h1>
        <p data-aos="fade-up">Deeply rooted in traditional old-world baking practices methods.</p>
      </div>

      <div className="about-details-container">
        <div className="about-text-block" data-aos="fade-right">
          <h2>A Heritage of Excellence</h2>
          <p>What started as a tiny corner operation in NYC has evolved into a standard for bread lovers. Our core values have remained identical over decades: unhurried natural fermentation processes, absolute ingredient transparency, and true human craftsmanship.</p>
          <p>We are a proud family owned collective pushing the boundaries of what artisan community distribution means today.</p>
        </div>
        <div className="about-img-frame" data-aos="fade-left">
          <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" alt="Bakers" />
        </div>
      </div>
    </div>
  );
};

export default About;