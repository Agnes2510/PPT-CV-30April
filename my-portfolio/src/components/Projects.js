import React from 'react';
import '../styles/projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: 'E-Commerce Platform',
      desc: 'A full-featured online store with payment integration and real-time inventory management.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    },
    {
      title: 'AI Chat Assistant',
      desc: 'An intelligent chatbot using OpenAI API for natural language processing and customer support.',
      tech: ['React', 'Python', 'OpenAI', 'WebSockets'],
    },
    {
      title: 'Task Management App',
      desc: 'A collaborative productivity tool with drag-and-drop features and team workspace.',
      tech: ['React', 'Firebase', 'CSS Grid', 'Redux'],
    },
    {
      title: 'Portfolio Website',
      desc: 'A personal showcase with smooth animations and responsive design.',
      tech: ['React', 'Plain CSS', 'Framer Motion', 'Assets'],
    }
  ];

  return (
    <div className="projects-container fade-in">
      <h2 className="page-title">Featured Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <button className="view-btn">View Project</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
