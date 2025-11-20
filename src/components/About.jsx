import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              I'm a B.Tech student at NIT Rourkela specializing in Metallurgical and Materials Engineering 
              with a passion for full-stack web development. I have hands-on experience building scalable 
              applications using Laravel, React, and MySQL, with a strong foundation in data structures and algorithms.
            </p>
            <p className="about-paragraph">
              During my internship at Subham Traders, I delivered a complete full-stack web application that 
              digitized construction service requests, improving efficiency by 30%. I've developed AI-powered 
              platforms and cryptocurrency analytics dashboards, showcasing my ability to integrate modern 
              technologies and APIs into real-world solutions.
            </p>
            <p className="about-paragraph">
              When I'm not coding, I'm competing in coding contests (ranked top 3.5% in LeetCode Weekly 404), 
              representing NIT Rourkela's cricket team, or exploring new frameworks and cloud technologies. 
              I'm always eager to take on challenging projects that push my technical boundaries.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <h3 className="stat-number">3+</h3>
                <p className="stat-label">Major Projects</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">7.74</h3>
                <p className="stat-label">CGPA at NIT Rourkela</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">Top 350</h3>
                <p className="stat-label">TVS E.P.I.C 6.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
