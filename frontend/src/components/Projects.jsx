import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Stock Market Prediction',
      description: 'A machine learning model using Long Short-Term Memory (LSTM) to predict future stock prices based on historical data fetched from Yahoo Finance using the yfinance library.',
      technologies: ['Python', 'LSTM', 'Machine Learning', 'yfinance', 'Data Analysis'],
      githubLink: '#',
      liveLink: null,
      category: 'Machine Learning'
    },
    {
      title: 'ClientSync - CRM System',
      description: 'A Spring Boot-based REST API to manage customer information. Implemented CRUD operations using Java, Maven, and Spring Web with RESTful endpoints for creating, updating, retrieving, and deleting customer data.',
      technologies: ['Spring Boot', 'Java', 'REST API', 'Maven', 'CRUD'],
      githubLink: '#',
      liveLink: null,
      category: 'Backend Development'
    },
    {
      title: 'Laptop Management System',
      description: 'A console-based Java application to manage laptop records with CRUD operations using JDBC. Implemented the DAO design pattern and PostgreSQL database integration with focus on clean architecture.',
      technologies: ['Java', 'JDBC', 'PostgreSQL', 'Maven', 'DAO Pattern'],
      githubLink: '#',
      liveLink: null,
      category: 'Backend Development'
    }
  ];

  return (
    <div className="projects-section">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">FEATURED PROJECTS</h2>
          <div className="section-line"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-category">{project.category}</div>
              
              <h3 className="project-title">{project.title}</h3>
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="project-tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                <Button className="project-btn" onClick={() => window.open(project.githubLink, '_blank')}>
                  <Github size={18} />
                  View Code
                </Button>
                {project.liveLink && (
                  <Button className="project-btn-secondary" onClick={() => window.open(project.liveLink, '_blank')}>
                    <ExternalLink size={18} />
                    Live Demo
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;