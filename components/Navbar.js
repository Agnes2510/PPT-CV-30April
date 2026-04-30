import React from 'react';
import '../styles/navbar.css';

const Navbar = ({ activeTab, setActiveTab }) => {
  const tabs = ['Profile', 'Education', 'Projects'];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">Agnes CV 💖</div>
        <ul className="navbar-tabs">
          {tabs.map((tab) => (
            <li
              key={tab}
              className={`navbar-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
