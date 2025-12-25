import React from 'react';
import { Code2, Database, Server, Globe } from 'lucide-react';
import '../styles/About.css';

const About = () => {
  const highlights = [
    {
      icon: <Code2 size={32} />,
      title: 'Full-Stack Development',
      description: 'Building end-to-end applications with React.js frontend and Java Spring Boot backend'
    },
    {
      icon: <Server size={32} />,
      title: 'Microservices Architecture',
      description: 'Experience in designing and implementing scalable microservices for ERP systems'
    },
    {
      icon: <Database size={32} />,
      title: 'Database Management',
      description: 'Proficient in SQL, MySQL, PostgreSQL, and SQLite for data persistence'
    },
    {
      icon: <Globe size={32} />,
      title: 'RESTful APIs',
      description: 'Creating robust REST APIs with Spring Boot and integrating with various services'
    }
  ];

  return (
    <div className="about-page">
      <div className="page-header">
        <h1 className="page-title">ABOUT ME</h1>
        <div className="page-line"></div>
        <p className="page-subtitle">Get to know more about my journey and expertise</p>
      </div>

      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I'm a <strong>BCA graduate</strong> from Kolkata, India, with a strong passion for technology and software development.
              My journey in tech has been driven by curiosity and the desire to build solutions that make a difference.
            </p>
            <p className="about-description">
              With hands-on experience in <strong>software development internships</strong>, I've worked on diverse projects ranging from
              <strong> microservices architecture for ERP systems</strong> to <strong>interactive e-learning platforms</strong>.
              I thrive in collaborative environments and enjoy tackling complex challenges with clean, modular code.
            </p>
            <p className="about-description">
              My expertise spans across <strong>Java ecosystem (Spring Boot, Hibernate, JDBC)</strong>, <strong>frontend development with React.js</strong>,
              and <strong>database management</strong>. I'm also exploring <strong>machine learning</strong> through projects like stock market prediction using LSTM.
            </p>
            <p className="about-passion">
              When I'm not coding, I'm learning new technologies, contributing to open-source projects, or exploring the latest trends in software architecture.
              I believe in continuous learning and staying updated with industry best practices.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">{highlight.icon}</div>
                <h3 className="highlight-title">{highlight.title}</h3>
                <p className="highlight-description">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
