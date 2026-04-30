import React, { useState } from 'react';
import ProjectModal from './ProjectModal';
import '../styles/projects.css';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      title: 'Portofolio',
      desc: 'Membuat website portofolio dinamis, terdapat actor user dan admin.',
      fullDesc: 'Website Portofolio dinamis ini dirancang untuk memberikan kemudahan bagi pengguna dalam mengelola konten pribadi mereka. Dilengkapi dengan sistem otentikasi admin, pengguna dapat memperbarui data profil, pendidikan, dan proyek secara real-time tanpa menyentuh kode.',
      tech: ['Php', 'Css', 'Laravel', 'SQL'],
      icon: '✨',
      role: 'Full Stack Developer',
      github: 'https://github.com/agnesgiovanny',
      demo: '#',
      features: [
        'Admin Authentication (Login/Register)',
        'Dynamic Content Management Dashboard',
        'Responsive Design for Mobile & Web',
        'CRUD functionality for all sections'
      ]
    },
    {
      title: 'PetShop',
      desc: 'Merancang aplikasi mobile untuk pembelian dan booking guna membantu toko hewan.',
      fullDesc: 'Aplikasi PetShop bertujuan untuk memudahkan pemilik hewan peliharaan dalam melakukan pemesanan layanan (booking) dan pembelian produk kebutuhan hewan secara digital. Fokus utama proyek ini adalah UX yang ramah pengguna untuk meningkatkan loyalitas pelanggan.',
      tech: ['SQL','JavaScript', 'HTML', 'Css'],
      icon: '🐶',
      role: 'UI Designer & Frontend Developer',
      github: 'https://github.com/agnesgiovanny',
      demo: '#',
      features: [
        'Booking System for Pet Grooming',
        'In-app Product Catalog',
        'User Profile & Pet Data Management',
        'Interactive UI with smooth animations'
      ]
    }
  ];

  return (
    <div className="projects-container fade-in">
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <h3 className="project-title">{project.icon} {project.title}</h3>
            <p className="project-desc">{project.desc}</p>
            <div className="project-tech">
              {project.tech.map((tag) => (
                <span key={tag} className="tech-tag">{tag}</span>
              ))}
            </div>
            <button 
              className="project-link-btn" 
              onClick={() => setSelectedProject(project)}
            >
              View Project ✨
            </button>
          </div>
        ))}
      </div>

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
};

export default Projects;
