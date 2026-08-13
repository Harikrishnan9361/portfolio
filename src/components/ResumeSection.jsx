import React from 'react';
import { motion } from 'framer-motion';
import { 
  Download, FileText, Mail, Phone, MapPin, 
  Briefcase, Code2, Database, Layout, Server, Wrench, Settings, 
  GraduationCap, Award, Languages, ChevronRight, ExternalLink, Globe
} from 'lucide-react';
import './ResumeSection.css';

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const ResumeSection = () => {
  return (
    <section className="resume-section" id="resume">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Full Stack Developer</span>
          <h2 className="section-title">
            <span className="gradient-text">Resume</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        <div className="resume-content-wrapper">
          
          {/* Top Info & Summary Card */}
          <motion.div 
            className="resume-header-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="resume-header-content">
              <div className="resume-title-box">
                <h3 className="resume-name">HARIKRISHNAN V</h3>
                <h4 className="resume-role">FULL STACK DEVELOPER</h4>
              </div>
              
              <div className="resume-contact-info">
                <div className="contact-item"><MapPin size={16}/> Bangalore</div>
                <div className="contact-item"><Phone size={16}/> +91-9361898726</div>
                <a href="mailto:harikrishnanv9361@gmail.com" className="contact-item"><Mail size={16}/> harikrishnanv9361@gmail.com</a>
                <a href="https://www.linkedin.com/in/harikrishnan-v-" target="_blank" rel="noreferrer" className="contact-item"><LinkedinIcon size={16}/> LinkedIn</a>
                <a href="https://github.com/Harikrishnan9361" target="_blank" rel="noreferrer" className="contact-item"><GithubIcon size={16}/> GitHub</a>
              </div>
            </div>

            <div className="resume-summary">
              <p>Motivated and enthusiastic Full Stack Developer with knowledge of Python, Django, HTML, CSS, JavaScript, React, MySQL, SQL, REST APIs, HTTP/HTTPS, JSON, and XML. Experienced in developing responsive web applications, integrating databases, building backend functionality, and creating user-friendly interfaces. Also familiar with application support activities including troubleshooting application issues, analysing logs, resolving technical problems, database troubleshooting, and working with ticketing tools such as ServiceNow and Jira. Strong problem-solving, analytical, debugging, and communication skills with a focus on delivering reliable, scalable, and user-friendly web applications and technical solutions.</p>
            </div>
            
            <div className="resume-download-btn-container">
              <a
                href="/resume.pdf"
                download="HARIKRISNAN_V_Resume.pdf"
                className="btn-primary resume-btn btn-download"
              >
                <motion.div
                  className="animated-download-icon"
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Download size={20} />
                </motion.div>
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          <div className="resume-grid">
            {/* Left Column */}
            <div className="resume-col-left">
              
              {/* Work Experience */}
              <motion.div 
                className="resume-category-box glass-card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="category-header">
                  <Briefcase size={24} className="category-icon" />
                  <h3 className="category-title">Experience</h3>
                </div>
                
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4 className="timeline-title">Full-Stack Development Trainee</h4>
                      <div className="timeline-subtitle">Besant Technologies | <span>[Month 2024 – Present]</span></div>
                      <ul className="timeline-list">
                        <li>Developed a scalable full-stack e-commerce web application using Python and Django, improving server-side response time by 20% through backend optimization.</li>
                        <li>Designed and optimized SQL database schemas for product listings and order management, maintaining 99.9% data accuracy across 100+ simulated daily transactions.</li>
                        <li>Built 10+ mobile-responsive web pages using HTML5, CSS3, and JavaScript, improving simulated user engagement by 15%.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Projects */}
              <motion.div 
                className="resume-category-box glass-card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="category-header">
                  <Code2 size={24} className="category-icon" />
                  <h3 className="category-title">Projects</h3>
                </div>
                
                <div className="resume-project-card">
                  <h4 className="project-title">VAHAD – Tourist Management System</h4>
                  <div className="project-tech">
                    {['HTML', 'CSS', 'JavaScript', 'Python', 'Django', 'MySQL'].map((tech, i) => (
                      <span key={i} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                  <ul className="project-list">
                    <li>Built a full-stack web-based Tourist Management System enabling users to discover, explore, and plan visits to tourist destinations through a centralized digital platform.</li>
                    <li>Implemented categorized tourist listings, search functionality, detailed descriptions, and image galleries to enhance trip planning and user experience.</li>
                    <li>Developed the frontend with HTML, CSS, and JavaScript, and the backend with Python (Django) and MySQL, ensuring efficient data handling, responsive design, and secure information management.</li>
                  </ul>
                  <div className="project-actions">
                    <a href="https://github.com/Harikrishnan9361/VAHAD-TMS" target="_blank" rel="noreferrer" className="btn-secondary btn-sm resume-action-btn">
                      <GithubIcon size={16} /> GitHub
                    </a>
                    <a href="https://hz2w1z8v-8000.inc1.devtunnels.ms/" target="_blank" rel="noreferrer" className="btn-primary btn-sm resume-action-btn">
                      <ExternalLink size={16} /> View Project
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="resume-col-right">
              
              {/* Technical Skills */}
              <motion.div 
                className="resume-category-box glass-card"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="category-header">
                  <Settings size={24} className="category-icon" />
                  <h3 className="category-title">Technical Skills</h3>
                </div>
                
                <div className="skills-groups">
                  <div className="skill-group">
                    <h5 className="skill-group-title">Languages</h5>
                    <div className="skill-tags">
                      <span>HTML</span><span>CSS</span><span>JavaScript</span><span>Python</span>
                    </div>
                  </div>
                  
                  <div className="skill-group">
                    <h5 className="skill-group-title">Frameworks & Libraries</h5>
                    <div className="skill-tags">
                      <span>Django</span><span>React (Basic)</span>
                    </div>
                  </div>
                  
                  <div className="skill-group">
                    <h5 className="skill-group-title">Web & APIs</h5>
                    <div className="skill-tags">
                      <span>REST APIs</span><span>HTTP/HTTPS</span><span>JSON</span><span>XML</span><span>Postman</span>
                    </div>
                  </div>
                  
                  <div className="skill-group">
                    <h5 className="skill-group-title">Database & Querying</h5>
                    <div className="skill-tags">
                      <span>MySQL</span><span>SQL Queries</span><span>Database Troubleshooting</span>
                    </div>
                  </div>
                  
                  <div className="skill-group">
                    <h5 className="skill-group-title">Support & Tools</h5>
                    <div className="skill-tags">
                      <span>Linux (Basic)</span><span>ServiceNow</span><span>Jira (Basic)</span><span>BMC Remedy (Basic)</span><span>Git</span><span>GitHub</span><span>VS Code</span>
                    </div>
                  </div>
                  
                  <div className="skill-group">
                    <h5 className="skill-group-title">Operating Systems</h5>
                    <div className="skill-tags">
                      <span>Linux (Basic)</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Education */}
              <motion.div 
                className="resume-category-box glass-card"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="category-header">
                  <GraduationCap size={24} className="category-icon" />
                  <h3 className="category-title">Education</h3>
                </div>
                
                <div className="education-card">
                  <h4 className="edu-title">Bachelor of Engineering (B.E.) in Computer Science Engineering</h4>
                  <div className="edu-subtitle">Surya Engineering College, Anna University at Erode</div>
                  <div className="edu-meta">
                    <span className="edu-date">2022 – 2026</span>
                    <span className="edu-score">80%</span>
                  </div>
                </div>
              </motion.div>
              
              <div className="resume-grid-half">
                {/* Certifications */}
                <motion.div 
                  className="resume-category-box glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="category-header">
                    <Award size={24} className="category-icon" />
                    <h3 className="category-title">Certifications</h3>
                  </div>
                  <ul className="cert-list">
                    <li>
                      <Award size={16} className="list-icon"/> 
                      <div>
                        <strong>Full-Stack Web Development</strong>
                        <span>Besant Technologies</span>
                      </div>
                    </li>
                    <li>
                      <Award size={16} className="list-icon"/> 
                      <div>
                        <strong>Python & MySQL</strong>
                        <span>Besant Technologies</span>
                      </div>
                    </li>
                  </ul>
                </motion.div>

                {/* Languages */}
                <motion.div 
                  className="resume-category-box glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <div className="category-header">
                    <Languages size={24} className="category-icon" />
                    <h3 className="category-title">Languages</h3>
                  </div>
                  <div className="language-tags">
                    <span>English</span>
                    <span>Tamil</span>
                    <span>Telugu</span>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
