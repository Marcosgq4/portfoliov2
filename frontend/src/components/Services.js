import React from 'react';
import { servicesBgImage, frontendSvg, backendSvg, leadership, atom2, linesSvg } from '../assets/images';

const Services = () => {
  const services = [
    {
      icon: frontendSvg,
      title: 'Front-end',
      description: 'Crafting intuitive and dynamic user interfaces with HTML, CSS, and JavaScript, ensuring a seamless user experience across all devices.'
    },
    {
      icon: backendSvg,
      title: 'Back-end',
      description: 'Building robust server-side logic with Python and Django, managing databases, and implementing APIs for scalable web applications.'
    },
    {
      icon: leadership,
      title: 'Leadership',
      description: 'Guiding teams to operational excellence at Amazon, leveraging strategic planning and a focus on efficiency and team development.',
      isCustomIcon: true
    },
    {
      icon: atom2,
      title: 'Research',
      description: 'Applying the scientific method to solve complex problems, with a detail-oriented approach to research and data analysis.',
      isCustomIcon: true
    }
  ];

  return (
    <section id="service" className="site-section section-services overlay text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h3>What i do</h3>
            <img src={linesSvg} className="img-lines" alt="lines" />
          </div>
          {services.map((service, index) => (
            <div key={index} className="col-sm-3">
              <div className="service">
                <img 
                  src={service.icon} 
                  alt={service.title}
                  className={service.isCustomIcon ? 'icon-custom' : ''}
                />
                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
