import React, { useEffect, useRef } from 'react';
import { linesSvg } from '../assets/images';

const Skills = () => {
  const skillsRef = useRef([]);

  const skills = [
    { name: 'Html/css', level: 70 },
    { name: 'Python', level: 82 },
    { name: 'Javascript', level: 72 },
    { name: 'Django', level: 78 },
    { name: 'C', level: 60 },
    { name: 'Java', level: 50 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.progress-bar');
            const targetWidth = progressBar.getAttribute('data-transitiongoal');
            progressBar.style.width = `${targetWidth}%`;
          }
        });
      },
      { threshold: 0.5 }
    );

    skillsRef.current.forEach((skill) => {
      if (skill) observer.observe(skill);
    });

    return () => {
      skillsRef.current.forEach((skill) => {
        if (skill) observer.unobserve(skill);
      });
    };
  }, []);

  return (
    <section className="site-section section-skills">
      <div className="container">
        <div className="text-center">
          <h3>My Skills</h3>
          <img src={linesSvg} className="img-lines" alt="lines" />
        </div>
        <div className="row">
          {skills.map((skill, index) => (
            <div key={skill.name} className="col-md-4">
              <div 
                className="skill"
                ref={(el) => skillsRef.current[index] = el}
              >
                <h4>{skill.name}</h4>
                <div className="progress">
                  <div 
                    className="progress-bar" 
                    role="progressbar" 
                    data-transitiongoal={skill.level}
                    style={{ width: '0%', transition: 'width 2s ease-in-out' }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
