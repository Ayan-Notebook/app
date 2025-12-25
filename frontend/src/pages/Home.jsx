import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  const handleDownloadCV = () => {
    window.open('https://customer-assets.emergentagent.com/job_showcaseme-6/artifacts/m5saij3f_Ayan%20Adhikary-CV.pdf', '_blank');
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-greeting">Hi, I'm</span>
              <span className="hero-name">AYAN ADHIKARY</span>
            </h1>
            <p className="hero-subtitle">Software Developer & Tech Enthusiast</p>
            <p className="hero-description">
              BCA graduate passionate about building scalable applications with Java, Spring Boot, and React.js.
              Experienced in developing enterprise solutions and innovative projects.
            </p>
            
            <div className="hero-cta">
              <Button className="btn-primary" onClick={() => navigate('/contact')}>
                <Mail size={20} />
                Get In Touch
              </Button>
              <Button className="btn-secondary" onClick={handleDownloadCV}>
                <Download size={20} />
                Download CV
              </Button>
            </div>

            <div className="hero-social">
              <a href="https://github.com/ayan" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/ayan" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={24} />
              </a>
              <a href="mailto:adhikaryayan000@gmail.com" className="social-link">
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="code-block">
              <div className="code-header">
                <div className="code-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="code-title">developer.java</span>
              </div>
              <div className="code-content">
                <pre>
                  <code>
{`public class Developer {
  private String name = "Ayan";
  private String role = "Software Developer";
  private String[] skills = {
    "Java", "Spring Boot", "React.js",
    "Python", "SQL", "Microservices"
  };
  
  public void develop() {
    while(learning) {
      code();
      build();
      innovate();
    }
  }
}`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Overview Section */}
      <div className="overview-section">
        <div className="overview-container">
          <h2 className="overview-title">What I Do</h2>
          <div className="overview-grid">
            <div className="overview-card" onClick={() => navigate('/projects')}>
              <div className="overview-icon">💻</div>
              <h3>Full-Stack Development</h3>
              <p>Building end-to-end applications with modern frameworks and best practices</p>
              <span className="overview-link">View Projects <ArrowRight size={16} /></span>
            </div>
            <div className="overview-card" onClick={() => navigate('/experience')}>
              <div className="overview-icon">🚀</div>
              <h3>Enterprise Solutions</h3>
              <p>Experience in developing scalable microservices and ERP systems</p>
              <span className="overview-link">See Experience <ArrowRight size={16} /></span>
            </div>
            <div className="overview-card" onClick={() => navigate('/skills')}>
              <div className="overview-icon">🛠️</div>
              <h3>Technical Expertise</h3>
              <p>Proficient in Java, Spring Boot, React.js, databases, and modern tools</p>
              <span className="overview-link">Explore Skills <ArrowRight size={16} /></span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-number">2+</span>
            <span className="stat-label">Internships</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3+</span>
            <span className="stat-label">Major Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Dedication</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
