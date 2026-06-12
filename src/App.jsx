import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Bakery from './pages/Bakery';
import Shop from './pages/Shop';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

function App() {
  // Device simulator state: 'desktop', 'tablet', or 'mobile'
  const [deviceMode, setDeviceMode] = useState('desktop');

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-back',
    });
  }, [deviceMode]); // Re-trigger animations safely when device mode changes

  return (
    <Router>
      {/* 1. Device Simulator Top Bar */}
      <div className="device-simulator-bar">
        <span className="simulator-title">Device Preview:</span>
        <div className="simulator-buttons">
          <button 
            className={`sim-btn ${deviceMode === 'desktop' ? 'active' : ''}`}
            onClick={() => setDeviceMode('desktop')}
            title="Desktop Mode"
          >
            🖥️ Desktop
          </button>
          <button 
            className={`sim-btn ${deviceMode === 'tablet' ? 'active' : ''}`}
            onClick={() => setDeviceMode('tablet')}
            title="Tablet Mode"
          >
            📟 Tablet
          </button>
          <button 
            className={`sim-btn ${deviceMode === 'mobile' ? 'active' : ''}`}
            onClick={() => setDeviceMode('mobile')}
            title="Mobile Mode"
          >
            📱 Mobile
          </button>
        </div>
      </div>

      {/* 2. Scalable Application Canvas Container */}
      <div className={`simulator-canvas ${deviceMode}-view`}>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/bakery" element={<Bakery />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;