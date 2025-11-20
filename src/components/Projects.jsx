import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'InterviewPrep-AI',
      description: 'AI-powered interview preparation platform with 50+ structured categories, automated questions, and real-time feedback. Reduced manual preparation time by 60% with secure RESTful authentication.',
      technologies: ['Laravel', 'MySQL', 'React-Bootstrap', 'OpenAI'],
      image: '🤖',
      github: 'https://github.com/suryaray345/interviewprep-ai',
      live: 'https://github.com/suryaray345/interviewprep-ai'
    },
    {
      title: 'CryptoGazer',
      description: 'Responsive cryptocurrency analytics dashboard tracking real-time prices for 10,000+ tokens via CoinCap API. Features TradingView charts, market sentiment from Alternative.me, and mobile-first UI design.',
      technologies: ['React', 'React-Bootstrap', 'Firebase', 'CoinCap API'],
      image: '📈',
      github: 'https://github.com/suryaray345/cryptogazer',
      live: 'https://cryptogazer-demo.web.app'
    },
    {
      title: 'Construction Management System',
      description: 'Full-stack web application for Subham Traders digitizing construction service requests and contractor management. Implemented client/server validation, reducing errors by 30%.',
      technologies: ['Laravel', 'MySQL', 'React-Bootstrap', 'REST APIs'],
      image: '�️',
      github: 'https://github.com/suryaray345',
      live: '#'
    },
    {
      title: 'Data Structures Visualizer',
      description: 'Interactive web application to visualize common data structures and algorithms. Built to enhance understanding of DSA concepts with step-by-step animations.',
      technologies: ['React', 'JavaScript', 'CSS3'],
      image: '🌳',
      github: 'https://github.com/suryaray345',
      live: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website built with React and Vite. Features smooth animations, gradient design, and mobile-first approach to showcase projects and skills.',
      technologies: ['React', 'Vite', 'CSS3', 'Vercel'],
      image: '🎨',
      github: 'https://github.com/suryaray345/portfolio',
      live: '#'
    },
    {
      title: 'LeetCode Problem Tracker',
      description: 'Web app to track LeetCode problem-solving progress with filtering by difficulty, topics, and completion status. Helps organize competitive programming practice.',
      technologies: ['React', 'Firebase', 'Material-UI'],
      image: '💻',
      github: 'https://github.com/suryaray345',
      live: '#'
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="projects-subtitle">Here are some of my recent works</p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <span className="project-emoji">{project.image}</span>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <i className="fab fa-github"></i> Code
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                    <i className="fas fa-external-link-alt"></i> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
