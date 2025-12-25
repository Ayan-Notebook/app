import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import '../styles/Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: 'Glopal Management and Services',
      role: 'Software Developer Intern',
      duration: 'May 2024 - Nov 2024',
      location: 'Kolkata, India',
      responsibilities: [
        'Collaborated with a team to design and implement microservices for an ERP system and EMR system',
        'Utilized C++ and gRPC for integration, and SQLite for data persistence',
        'Developed asynchronous service handlers and defined .proto contracts',
        'Ensured a modular, scalable architecture for high performance'
      ],
      technologies: ['C++', 'gRPC', 'SQLite', 'Microservices', 'ERP', 'EMR']
    },
    {
      company: 'Learnknow Digital',
      role: 'Articulate Developer Intern',
      duration: 'Jul 2024 - Dec 2024',
      location: 'Kolkata, India',
      responsibilities: [
        'Developed interactive e-learning modules using Articulate Storyline',
        'Designed engaging scenarios, quizzes, and gamified content to enhance learner experience',
        'Involved in developing Courses using Articulate software and Javascript for functional activity',
        'Gained experience in communicating with clients to resolve their problems and working with the team'
      ],
      technologies: ['Articulate Storyline', 'JavaScript', 'E-Learning', 'Client Communication']
    }
  ];

  return (
    <div className="experience-page">
      <div className="page-header">
        <h1 className="page-title">WORK EXPERIENCE</h1>
        <div className="page-line"></div>
        <p className="page-subtitle">My professional journey and accomplishments</p>
      </div>

      <div className="experience-container">
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-icon">
                <Briefcase size={24} />
              </div>
              
              <div className="experience-content">
                <div className="experience-header">
                  <h3 className="experience-role">{exp.role}</h3>
                  <div className="experience-meta">
                    <span className="experience-duration">
                      <Calendar size={16} />
                      {exp.duration}
                    </span>
                    <span className="experience-location">
                      <MapPin size={16} />
                      {exp.location}
                    </span>
                  </div>
                </div>
                
                <h4 className="experience-company">{exp.company}</h4>
                
                <ul className="experience-responsibilities">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
                
                <div className="experience-technologies">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
