import React from 'react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your custom wholesale or order inquiry message was recorded successfully.");
  };

  return (
    <div className="contact-page-wrapper">
      <div className="contact-grid" data-aos="fade-up">
        
        {/* Info Grid Card */}
        <div className="contact-info-panel">
          <h2>Visit Our Union Square Flagship</h2>
          <p className="contact-meta-desc">Stop by to grab early morning items or discuss wholesale catering opportunities.</p>
          <div className="info-detail-rows">
            <p><strong>📍 Address:</strong> 18 E 16th St, New York, NY 10003</p>
            <p><strong>📞 Hotline:</strong> (212) 555-0192</p>
            <p><strong>⏰ Hours:</strong> Mon - Sun: 6:00 AM - 8:00 PM</p>
          </div>
        </div>

        {/* Input Form Panel */}
        <div className="contact-form-panel">
          <h3>Drop Us A Message</h3>
          <form onSubmit={handleSubmit} className="premium-form-layout">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email Address" required />
            <textarea rows="5" placeholder="Tell us how we can help..." required></textarea>
            <button type="submit" className="form-submit-action-btn">Send Secure Message</button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;