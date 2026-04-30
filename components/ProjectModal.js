import React, { useEffect } from 'react';
import '../styles/projects.css';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="modal-body">
          <div className="modal-header">
            <h2 className="modal-title">{project.icon} {project.title}</h2>
            <div className="modal-role-badge">✨ Role: {project.role}</div>
          </div>

          <div className="modal-preview-placeholder">
            <div className="preview-glow"></div>
            <span>{project.title} Preview ✨</span>
          </div>

          <div className="modal-main">
            <div className="modal-description-section">
              <h3>📝 Project Overview</h3>
              <p>{project.fullDesc}</p>
              
              <div className="modal-features">
                <h3>📊 Key Features</h3>
                <ul>
                  {project.features.map((feature, index) => (
                    <li key={index}>💖 {feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="modal-sidebar">
              <div className="modal-tech-section">
                <h3>🛠️ Technologies</h3>
                <div className="modal-tech-tags">
                  {project.tech.map((tag) => (
                    <span key={tag} className="modal-tech-tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="modal-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="modal-link github">
                    GitHub Repo 🛠️
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="modal-link demo">
                    Live Demo ✨
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
