import React, { useEffect, useState } from 'react';
import '../styles/profile.css';

// Fix for Expo Web asset loading
import profileImgAsset from '../assets/images/profilePicture.png';
const profileImg = typeof profileImgAsset === 'object' ? profileImgAsset.uri || profileImgAsset.default : profileImgAsset;

const Profile = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  const skills = [
    { name: 'JavaScript', level: 90, icon: '✨' },
    { name: 'React', level: 85, icon: '⚛️' },
    { name: 'HTML/CSS', level: 80, icon: '🎨' },
    { name: 'Problem Solving', level: 75, icon: '🧩' },
  ];

  return (
    <div className="profile-container fade-in">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-photo-container">
            <img src={profileImg} alt="Agnes Giovanny" className="profile-photo" />
          </div>
          <h1 className="profile-name">Agnes Giovanny</h1>
          <p className="profile-bio">
            Passionate Full Stack Developer with a love for creating beautiful, 
            functional, and user-centric web applications. ✨ Always learning, 
            always growing 💖.
          </p>
        </div>

        <div className="skills-section">
          <h2 className="section-title">My Skills ✨</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.icon} {skill.name}</span>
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
