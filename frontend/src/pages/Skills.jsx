import React from 'react';
import '../styles/Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: [
        { name: 'Core Java', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'SQL', level: 85 }
      ]
    },
    {
      category: 'Frameworks & Libraries',
      skills: [
        { name: 'Spring Boot', level: 85 },
        { name: 'React.js', level: 80 },
        { name: 'Hibernate', level: 75 },
        { name: 'JDBC', level: 85 }
      ]
    },
    {
      category: 'Databases & Tools',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'Git/GitHub', level: 85 },
        { name: 'Maven', level: 80 }
      ]
    },
    {
      category: 'Development & Methodologies',
      skills: [
        { name: 'REST APIs', level: 85 },
        { name: 'Microservices', level: 75 },
        { name: 'Agile/Scrum', level: 80 },
        { name: 'SDLC', level: 80 }
      ]
    }
  ];

  return (
    <div className="skills-page">
      <div className="page-header">
        <h1 className="page-title">TECHNICAL SKILLS</h1>
        <div className="page-line"></div>
        <p className="page-subtitle">My technical expertise and proficiency levels</p>
      </div>

      <div className="skills-container">
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="additional-skills">
          <h3 className="additional-title">Additional Skills & Tools</h3>
          <div className="skills-tags">
            <span className="skill-tag">Visual Studio Code</span>
            <span className="skill-tag">Eclipse</span>
            <span className="skill-tag">ERPNext</span>
            <span className="skill-tag">Data Structures</span>
            <span className="skill-tag">Algorithms</span>
            <span className="skill-tag">gRPC</span>
            <span className="skill-tag">SQLite</span>
            <span className="skill-tag">Articulate Storyline</span>
            <span className="skill-tag">MS Office</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
