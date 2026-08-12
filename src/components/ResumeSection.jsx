import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText, CheckCircle2, Sparkles } from 'lucide-react';
import './ResumeSection.css';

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
          <span className="section-subtitle">08. CURRICULUM VITAE</span>
          <h2 className="section-title">
            My <span className="gradient-text">Resume</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        {/* Resume Preview Banner Card */}
        <motion.div
          className="resume-card glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="resume-card-glow" />

          <div className="resume-content-left">
            <div className="resume-icon-box">
              <FileText size={40} className="resume-file-icon" />
            </div>

            <div className="resume-info">
              <div className="resume-badge">
                <Sparkles size={14} />
                <span>OFFICIAL RESUME</span>
              </div>
              <h3 className="resume-headline">HARIKRISNAN V — Full Stack Developer Resume</h3>
              <p className="resume-subline">
                Full Stack Developer with hands-on experience building responsive, scalable web applications using HTML, CSS, JavaScript, Python (Django), React, Node.js, and MySQL.
              </p>

              <div className="resume-highlights-list">
                <span className="highlight-item">
                  <CheckCircle2 size={16} className="check-icon" />
                  <span>VAHAD Tourist Management System</span>
                </span>
                <span className="highlight-item">
                  <CheckCircle2 size={16} className="check-icon" />
                  <span>E-Commerce Web Application</span>
                </span>
                <span className="highlight-item">
                  <CheckCircle2 size={16} className="check-icon" />
                  <span>Besant Technologies Trainee (6 Months)</span>
                </span>
                <span className="highlight-item">
                  <CheckCircle2 size={16} className="check-icon" />
                  <span>B.E. Computer Science (2022–2026)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons Group */}
          <div className="resume-actions-group">
            {/* Download Resume Button */}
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

            {/* View Resume Button */}
            <a
              href="c:\Users\vakki\Downloads\Harikrishnan V resume.pdf"
              target="c:\Users\vakki\Downloads\Harikrishnan V resume.pdf"
              rel="noopener noreferrer"
              className="btn-secondary resume-btn btn-view"
            >
              <ExternalLink size={20} />
              <span>View Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;
