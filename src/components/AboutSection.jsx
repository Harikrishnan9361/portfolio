import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Briefcase, UserCheck, Terminal, Award, CheckCircle2 } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import './AboutSection.css';

const stats = [
  { label: 'College Score', value: '80%', icon: <GraduationCap size={20} /> },
  { label: 'Primary Stack', value: 'Python + React', icon: <Code2 size={20} /> },
  { label: 'Featured Project', value: 'VAHAD System', icon: <Terminal size={20} /> },
  { label: 'Experience', value: 'Besant Trainee', icon: <Briefcase size={20} /> },
];

const AboutSection = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">01. WHO I AM</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        <div className="about-grid">
          {/* Left Column: Real Profile Photo Card */}
          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="avatar-card glass-card">
              <div className="avatar-glow" />
              <div className="avatar-img-container">
                <img src={profileImg} alt="Harikrishnan V Profile" className="profile-real-photo" />
                <div className="avatar-tag">
                  <Code2 size={16} />
                  <span>Full Stack Dev</span>
                </div>
              </div>

              {/* Developer Fast Facts */}
              <div className="developer-info-list">
                <div className="info-item">
                  <span className="info-label">Name:</span>
                  <span className="info-value">Harikrishnan V</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Education:</span>
                  <span className="info-value">B.E. CSE (2026)</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Location:</span>
                  <span className="info-value highlight-cyan">Bangalore, India</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Main Project:</span>
                  <span className="info-value highlight-purple">VAHAD System</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio, Experience & Education */}
          <motion.div
            className="about-right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="about-bio glass-card">
              <p className="bio-paragraph">
                I'm <strong>Harikrishnan V</strong>, a Computer Science Engineering graduate (2026) and aspiring <strong>Full Stack Developer & Support Engineer</strong> based in Bangalore.
              </p>
              <p className="bio-paragraph">
                I enjoy building modern web applications using <strong>React, Python, Django, JavaScript, HTML, CSS and MySQL</strong>.
              </p>
              <p className="bio-paragraph">
                I'm continuously improving my development skills and looking for opportunities where I can learn, contribute and grow as a software developer.
              </p>
            </div>

            {/* Experience Card */}
            <div className="education-card glass-card" style={{ borderLeftColor: 'var(--accent-purple)' }}>
              <div className="edu-icon-box" style={{ color: 'var(--accent-purple)', background: 'rgba(139, 92, 246, 0.15)', borderColor: 'rgba(139, 92, 246, 0.3)' }}>
                <Briefcase size={26} />
              </div>
              <div className="edu-details">
                <div className="edu-header">
                  <h3 className="edu-title">Full-Stack Development Trainee</h3>
                  <span className="edu-year" style={{ color: 'var(--accent-purple)', borderColor: 'rgba(139, 92, 246, 0.3)' }}>Besant Technologies (2024 - Present)</span>
                </div>
                <p className="edu-description">
                  Developed scalable full-stack web applications with Python & Django, designed & optimized SQL database schemas, and built 10+ mobile-responsive web pages.
                </p>
              </div>
            </div>

            {/* Education Card */}
            <div className="education-card glass-card">
              <div className="edu-icon-box">
                <GraduationCap size={26} />
              </div>
              <div className="edu-details">
                <div className="edu-header">
                  <h3 className="edu-title">B.E. Computer Science and Engineering</h3>
                  <span className="edu-year">2022 – 2026</span>
                </div>
                <p className="edu-description">
                  <strong>Surya Engineering College, Anna University at Erode (80%)</strong>. Focused on software engineering, database design, OOP, and full-stack development.
                </p>
              </div>
            </div>

            {/* Animated Stats Cards Grid */}
            <div className="stats-grid">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  className="stat-card glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                  whileHover={{ scale: 1.03, translateY: -4 }}
                >
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-value gradient-text">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
