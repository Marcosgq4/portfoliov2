import React from 'react';
import { linesSvg } from '../assets/images';

const About = () => {
  return (
    <section id="about" className="site-section section-about text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-md-offset-3">
            <h2>About</h2>
            <img src={linesSvg} className="img-lines" alt="lines" />
            <p>
              Greetings! I'm Marcos, a versatile full-stack developer with a chemistry background, 
              blending rigorous analysis with programming prowess. Educated at Florida International 
              University and certified by Harvard, my expertise spans Python, Java, C, Flask, Django, 
              and JavaScript.
            </p>
            <p>
              From academic achievements to leading teams at Amazon, I excel in both code and leadership. 
              I relish new tech challenges and am ready to elevate your projects with a distinct mix of 
              scientific acumen and software development.
            </p>
            <p>
              Interested in a unique perspective for your next project? Connect with me and let's make it happen!
            </p>
            <a 
              href="https://www.linkedin.com/in/marcos-gomez-706bb21b4" 
              className="btn btn-fill" 
              target="_blank"
              rel="noopener noreferrer"
            >
              CONNECT ON LINKEDIN
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
