import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import Education from './components/Education';
import Projects from './components/Projects';

function App() {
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
      <main className="content">
        {renderContent()}
      </main>
      <footer className="footer">
        <p>&copy; 2024 Alex Johnson Portfolio. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;
