import React, { useState } from 'react';
import PortfolioModal from './PortfolioModal';
import { portfolio1, portfolio2, portfolio3, portfolio4, portfolio5, portfolio6, linesSvg } from '../assets/images';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Task Manager',
      image: portfolio1,
      description: `This is my Task Manager App. This project was my final project to obtain the CS50W certification. 
      The idea behind it was to create an app that could help the user prioritize their tasks. When you create a task for yourself, 
      the program asks you to give it a due date and a level of importance. Then, it will show you all of your tasks, in order, 
      with the most important tasks that are due sooner all the way at the top and the least important tasks that are due later, 
      at the bottom. This would help anyone organize their work day to accomplish the most important tasks in order of priority. 
      You're also able to complete, update or delete your tasks at any point, if you choose to.`,
      projectUrl: '/task_manager' // Will be handled by routing later
    },
    {
      id: 2,
      title: 'Network',
      image: portfolio2,
      description: `This is my Network App. This project had the purpose to create an app resembling a social network. 
      While this app is not as sophisticated as Facebook, it allows every user to create and edit their own posts. 
      These posts are then posted according to their date of creation and paginated so that only a limited amount of them 
      can be shown in each page. You can also follow or unfollow other users, as well as like or unlike their posts, 
      and you can selectively see the posts of the users you follow, rather than watching everything available in the network.`,
      projectUrl: '/network' // Will be handled by routing later
    },
    {
      id: 3,
      title: 'Project Title',
      image: portfolio3,
      description: "There's nothing here yet. Check again soon for more projects!",
      projectUrl: null
    },
    {
      id: 4,
      title: 'Project Title',
      image: portfolio4,
      description: "There's nothing here yet. Check again soon for more projects!",
      projectUrl: null
    },
    {
      id: 5,
      title: 'Project Title',
      image: portfolio5,
      description: "There's nothing here yet. Check again soon for more projects!",
      projectUrl: null
    },
    {
      id: 6,
      title: 'Project Title',
      image: portfolio6,
      description: "There's nothing here yet. Check again soon for more projects!",
      projectUrl: null
    }
  ];

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const handleProjectLink = (projectUrl) => {
    if (projectUrl) {
      // This will be handled by React Router later
      window.location.href = projectUrl;
    }
  };

  return (
    <section id="portfolio" className="site-section section-portfolio">
      <div className="container">
        <div className="text-center">
          <h3>My recent Works</h3>
          <img src={linesSvg} className="img-lines" alt="lines" />
        </div>
        <div className="row">
          {projects.map((project) => (
            <div key={project.id} className="col-md-4 col-xs-6">
              <div className="portfolio-item">
                <img src={project.image} className="img-res" alt={project.title} />
                <div className="portfolio-item-info">
                  <h4>{project.title}</h4>
                  <a 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      openModal(project);
                    }}
                  >
                    <span className="glyphicon glyphicon-eye-open"></span>
                  </a>
                  {project.projectUrl && (
                    <a 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        handleProjectLink(project.projectUrl);
                      }}
                    >
                      <span className="glyphicon glyphicon-link"></span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <PortfolioModal 
          project={selectedProject} 
          onClose={closeModal} 
        />
      )}
    </section>
  );
};

export default Portfolio;
