import React, { useState, useEffect } from 'react';
import marcosLogo from '../assets/img/marcos_logo2.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header 
      id="masthead" 
      className={`site-header ${isScrolled ? 'scrolled' : ''}`}
      style={{
        background: isScrolled ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)',
        padding: isScrolled ? '0px 0' : '0px 0',
        boxShadow: isScrolled ? '0px 0px 20px 6px rgba(0, 0, 0, 0.2)' : '0px 0px 20px 6px rgba(0, 0, 0, 0)',
        transition: 'all 0.3s ease-in-out'
      }}
    >
      <nav id="primary-navigation" className="site-navigation">
        <div className="container">
          <div className="navbar-header page-scroll">
            <button 
              type="button" 
              className={`navbar-toggle ${isMenuOpen ? '' : 'collapsed'}`}
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
            >
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
            </button>
            
            <a href="#hero" className="site-logo" onClick={() => scrollToSection('hero')}>
              <img src={marcosLogo} alt="Marcos Logo" />
            </a>
          </div>

          <div className={`main-menu ${isMenuOpen ? 'in' : ''}`} id="portfolio-perfect-collapse">
            <ul className="nav navbar-nav navbar-right">
              <li className="page-scroll">
                <a href="#hero" onClick={() => scrollToSection('hero')}>Home</a>
              </li>
              <li className="page-scroll">
                <a href="#about" onClick={() => scrollToSection('about')}>About</a>
              </li>
              <li className="page-scroll">
                <a href="#service" onClick={() => scrollToSection('service')}>Service</a>
              </li>
              <li className="page-scroll">
                <a href="#portfolio" onClick={() => scrollToSection('portfolio')}>Portfolio</a>
              </li>
              <li className="page-scroll">
                <a href="#resume" onClick={() => scrollToSection('resume')}>Resume</a>
              </li>
              {/* Note: Authentication links will be handled by the main app */}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
