import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Java', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'JavaScript', level: 85 },
        { name: 'SQL', level: 80 },
        { name: 'HTML/CSS', level: 90 },
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'Laravel', level: 85 },
        { name: 'React-Bootstrap', level: 80 },
        { name: 'Tailwind CSS', level: 75 },
      ]
    },
    {
      title: 'Tools & Cloud',
      skills: [
        { name: 'Git/GitHub', level: 85 },
        { name: 'RESTful APIs', level: 85 },
        { name: 'Firebase', level: 75 },
        { name: 'MySQL', level: 80 },
        { name: 'AWS Basics', level: 65 },
      ]
    }
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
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
      </div>
    </section>
  );
};

export default Skills;
