import React, { useState } from 'react';
import '../App.css';
import '../styles/navbar.css';
import '../styles/profile.css';
import '../styles/education.css';
import '../styles/projects.css';

import Navbar from '../components/Navbar';
import Profile from '../components/Profile';
import Education from '../components/Education';
import Projects from '../components/Projects';

export default function Index() {
  const [activeTab, setActiveTab] = useState('Profile');

  const renderContent = () => {
    switch (activeTab) {
      case 'Profile':
        return <Profile />;
      case 'Education':
        return <Education />;
      case 'Projects':
        return <Projects />;
      default:
        return <Profile />;
    }
  };

  return (
    <div className="App">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="content-wrapper">
        <div className="main-content">
          {renderContent()}
        </div>
        <footer className="footer">
          <p>&copy; 2024 Agnes Giovanny CV 💖. Built with Love & React ✨</p>
        </footer>
      </div>
    </div>
  );
}