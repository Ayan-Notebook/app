import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { Button } from './ui/button';
import '../styles/Hero.css';

const Hero = () => {
  const handleDownloadCV = () => {
    window.open('https://customer-assets.emergentagent.com/job_showcaseme-6/artifacts/m5saij3f_Ayan%20Adhikary-CV.pdf', '_blank');
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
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
            <Button className="btn-primary" onClick={scrollToContact}>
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

      <div className="hero-scroll-indicator">
        <div className="scroll-line"></div>
        <span className="scroll-text">Scroll Down</span>
      </div>
    </div>
  );
};

export default Hero;
