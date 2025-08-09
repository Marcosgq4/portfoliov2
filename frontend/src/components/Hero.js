import React from 'react';
import { heroImage, coderTransparent } from '../assets/images';

const Hero = () => {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroStyle = {
    background: `url(${heroImage}) no-repeat center / cover`,
    height: '100%',
    width: '100%',
    minHeight: '700px'
  };

  return (
    <div id="hero" className="hero" style={heroStyle}>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h1>Marcos Gomez</h1>
            <div className="page-scroll">
              <p className="job-title">Full Stack Developer</p>
              <a 
                href="https://www.linkedin.com/in/marcos-gomez-706bb21b4" 
                className="btn btn-fill" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                LINKEDIN
              </a>
              <div className="clearfix visible-xxs"></div>
              <a 
                href="#portfolio" 
                className="btn btn-border"
                onClick={scrollToPortfolio}
              >
                PROJECTS
              </a>
            </div>
          </div>
          
          <div className="col-md-6 text-right">
            <img 
              src={coderTransparent} 
              alt="picture-of-marcos"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
