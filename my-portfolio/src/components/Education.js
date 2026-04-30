import React from 'react';
import '../styles/education.css';

const Education = () => {
  const educationData = [
    {
      school: 'Stanford University',
      major: 'M.S. in Computer Science',
      years: '2020 - 2022',
      description: 'Specialized in Artificial Intelligence and Web Technologies. Graduated with honors.'
    },
    {
      school: 'University of California, Berkeley',
      major: 'B.S. in Software Engineering',
      years: '2016 - 2020',
      description: 'Focused on core algorithms, data structures, and systems design. Active member of the Coding Club.'
    }
  ];

  return (
    <div className="education-container fade-in">
      <h2 className="page-title">Education Journey</h2>
      <div className="timeline">
        {educationData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="education-years">{item.years}</span>
              <h3 className="education-school">{item.school}</h3>
              <h4 className="education-major">{item.major}</h4>
              <p className="education-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
