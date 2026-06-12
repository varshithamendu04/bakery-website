import React from 'react';

const Section = ({ title, text, image, reverse }) => {
  return (
    <section className={`content-section ${reverse ? 'reverse' : ''}`}>
      <div className="section-text" data-aos="fade-right">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="section-image" data-aos="fade-left">
        <img src={image} alt={title} />
      </div>
    </section>
  );
};

export default Section;