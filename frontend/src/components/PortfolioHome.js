import React, { useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Services from './Services';
import Portfolio from './Portfolio';
import Resume from './Resume';
import Footer from './Footer';
import '../styles/portfolio.css';

const PortfolioHome = () => {
  useEffect(() => {
    // Add Google Fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css?family=Open+Sans:300,400,600,700';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="portfolio-home">
      <Header />
      <Hero />
      <main id="main" className="site-main">
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Resume />
      </main>
      <Footer />
    </div>
  );
};

export default PortfolioHome;
