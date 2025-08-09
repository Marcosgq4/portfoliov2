import React from 'react';
import { linesSvg } from '../assets/images';

const Resume = () => {
  return (
    <section id="resume" className="site-section section-form text-center">
      <div className="container">
        <h3>DOWNLOAD MY RESUME</h3>
        <div>
          <img src={linesSvg} className="img-lines" alt="lines" />
        </div>
        <a 
          href="/resume/resume1_24.pdf" 
          className="btn btn-border" 
          download="Marcos_Gomez_Resume"
        >
          Download Resume <span className="glyphicon glyphicon-download"></span>
        </a>
      </div>
    </section>
  );
};

export default Resume;
