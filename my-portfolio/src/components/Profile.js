import React, { useEffect, useState } from 'react';
import '../styles/profile.css';
import profileImg from '../assets/profile.png';

const Profile = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    setTimeout(() => setAnimate(true), 100);
  }, []);

  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'HTML/CSS', level: 80 },
    { name: 'Problem Solving', level: 75 },
  ];

  return (
    <div className="profile-container fade-in">
      <div className="profile-card">
        <div className="profile-header">
          <img src={profileImg} alt="Profile" className="profile-photo" />
          <h1 className="profile-name">Alex Johnson</h1>
          <p className="profile-bio">
            Passionate Full Stack Developer with a knack for creating elegant, 
            user-centric web applications. I love turning complex problems into 
            simple, beautiful, and intuitive designs.
          </p>
        </div>

        <div className="skills-section">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ 
                      width: animate ? `${skill.level}%` : '0%',
                      transition: 'width 1.5s cubic-bezier(0.1, 0, 0.2, 1)'
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
