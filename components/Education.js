import React from 'react';
import '../styles/education.css';

const Education = () => {
  const educationData = [
    {
      school: 'BINUS University @Malang',
      major: 'Computer Science',
      years: '2024 - now',
      description: 'Belajar mengenai Computer Science ✨',
      icon: '🎓'
    },
    {
      school: 'SMA Katolik St.Albertus Malang',
      major: 'IPA',
      years: '2021 - 2024',
      description: 'Belajar mengenai IPA 📚',
      icon: '🏫'
    },
    {
      school: 'SMP Katolik Yos Soedarso Blitar',
      major: 'General',
      years: '2018 - 2021',
      description: 'Belajar materi SMP pada umumnya 📖',
      icon: '✨'
    }
  ];

  return (
    <div className="education-container fade-in">
      <h2 className="page-title">Education Journey 💖</h2>
      <div className="timeline">
        {educationData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="education-years">{item.icon} {item.years}</span>
              <h3 className="education-school">{item.school}</h3>
              <p className="education-major">{item.major}</p>
              <p className="education-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
