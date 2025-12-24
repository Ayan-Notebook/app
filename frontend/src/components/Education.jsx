import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import '../styles/Education.css';

const Education = () => {
  const education = [
    {
      institution: 'Maulana Abul Kalam Azad University',
      degree: 'Bachelor in Computer Application (BCA)',
      duration: 'Sep 2021 - Sep 2024',
      location: 'Kolkata, India',
      gpa: '7.87 / 10',
      highlights: [
        'Graduated in Computer Applications with hands-on experience in programming',
        'Strong foundation in databases, web development, and software engineering principles',
        'Completed coursework in Data Structures, Algorithms, and System Design'
      ]
    }
  ];

  const certifications = [
    {
      name: 'Core Java',
      issuer: 'Oneroadmap',
      date: 'Apr 2025'
    },
    {
      name: 'SQL',
      issuer: 'Oneroadmap',
      date: 'Apr 2025'
    }
  ];

  return (
    <div className="education-section">
      <div className="education-container">
        <div className="section-header">
          <h2 className="section-title">EDUCATION & CERTIFICATIONS</h2>
          <div className="section-line"></div>
        </div>

        <div className="education-content">
          <div className="education-block">
            <h3 className="subsection-title">
              <GraduationCap size={28} />
              Education
            </h3>
            {education.map((edu, index) => (
              <div key={index} className="education-card">
                <div className="education-header">
                  <h4 className="education-degree">{edu.degree}</h4>
                  <span className="education-gpa">GPA: {edu.gpa}</span>
                </div>
                <h5 className="education-institution">{edu.institution}</h5>
                <div className="education-meta">
                  <span className="education-duration">{edu.duration}</span>
                  <span className="education-location">{edu.location}</span>
                </div>
                <ul className="education-highlights">
                  {edu.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="certifications-block">
            <h3 className="subsection-title">
              <Award size={28} />
              Certifications
            </h3>
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="certification-card">
                  <div className="certification-icon">
                    <Award size={24} />
                  </div>
                  <h4 className="certification-name">{cert.name}</h4>
                  <p className="certification-issuer">{cert.issuer}</p>
                  <span className="certification-date">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;