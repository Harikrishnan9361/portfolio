import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Send, Sparkles, Terminal } from 'lucide-react';
import './Hero.css';

// Lazy load heavy Three.js 3D canvas
const Hero3D = lazy(() => import('./canvas/Hero3D'));

// Floating tech stack badges around the hero graphic
const floatingItems = [
  { name: 'React.js', icon: '⚛️', top: '10%', left: '12%', delay: 0 },
  { name: 'Python', icon: '🐍', top: '25%', right: '8%', delay: 0.5 },
  { name: 'Django', icon: '🎸', bottom: '28%', left: '8%', delay: 1 },
  { name: 'MySQL', icon: '🐬', bottom: '15%', right: '12%', delay: 1.5 },
];

const Hero = () => {
  // Container stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] },
    },
  };

  return (
    <section className="hero-section" aria-label="Hero Introduction">
      {/* Lazy-Loaded 3D Interactive Scene & Particle Field */}
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>

      {/* Background ambient lighting glows */}
      <div className="hero-glow hero-glow-blue" aria-hidden="true" />
      <div className="hero-glow hero-glow-purple" aria-hidden="true" />
      <div className="hero-glow hero-glow-cyan" aria-hidden="true" />

      {/* Decorative Particle Grid Background */}
      <div className="hero-grid-pattern" aria-hidden="true" />

      <div className="container hero-container">
        {/* Main Hero Content */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Status Badge */}
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="pulse-dot" />
            <Sparkles size={14} className="badge-icon" />
            <span>Available for Full Stack Opportunities (2026)</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 className="hero-title" variants={itemVariants}>
            Hi, I'm <span className="gradient-text hero-name">Harikrishnan V</span>
          </motion.h1>

          {/* Role Subheading */}
          <motion.div className="hero-role-wrapper" variants={itemVariants}>
            <Terminal size={22} className="role-icon" />
            <h2 className="hero-role">
              Full Stack Developer
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p className="hero-description" variants={itemVariants}>
            Computer Science Engineering graduate passionate about building modern, scalable and interactive web applications.
          </motion.p>

          {/* Action Buttons */}
          <motion.div className="hero-cta-group" variants={itemVariants}>
            <Link to="/projects" className="btn-primary hero-btn" aria-label="View My Projects">
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </Link>

            <a
              href="/resume.pdf"
              download="Harikrishnan_V_Resume.pdf"
              className="btn-secondary hero-btn"
              aria-label="Download Resume"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <Link to="/contact" className="btn-connect hero-btn" aria-label="Let's Connect">
              <Send size={18} />
              <span>Let's Connect</span>
            </Link>
          </motion.div>

          {/* Tech Stack Chips Bar */}
          <motion.div className="hero-tech-bar" variants={itemVariants}>
            <span className="tech-bar-label">Primary Stack:</span>
            <div className="tech-chips">
              {['Python', 'Django', 'React.js', 'JavaScript', 'MySQL', 'Git'].map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Visual Hub (3D / Floating Graphic Container) */}
        <div className="hero-visual">
          <motion.div
            className="visual-card-wrapper"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="visual-core-glow" aria-hidden="true" />
            <div className="visual-glass-card">
              <div className="card-header">
                <div className="window-dots" aria-hidden="true">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <div className="window-title">harikrishnan.config.js</div>
              </div>
              <div className="card-code-body">
                <pre>
                  <code>
                    <span className="code-keyword">const</span> <span className="code-variable">developer</span> = &#123;<br />
                    &nbsp;&nbsp;<span className="code-prop">name</span>: <span className="code-string">'Harikrishnan V'</span>,<br />
                    &nbsp;&nbsp;<span className="code-prop">role</span>: <span className="code-string">'Full Stack Developer'</span>,<br />
                    &nbsp;&nbsp;<span className="code-prop">degree</span>: <span className="code-string">'B.E. CS & Eng (2026)'</span>,<br />
                    &nbsp;&nbsp;<span className="code-prop">mainProject</span>: <span className="code-string">'VAHAD — Tourist Mgmt'</span>,<br />
                    &nbsp;&nbsp;<span className="code-prop">status</span>: <span className="code-string">'Ready to Innovate 🚀'</span><br />
                    &#125;;
                  </code>
                </pre>
              </div>
            </div>

            {/* Floating technology elements */}
            {floatingItems.map((item) => (
              <motion.div
                key={item.name}
                className="floating-chip"
                style={{
                  top: item.top,
                  left: item.left,
                  right: item.right,
                  bottom: item.bottom,
                }}
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                  delay: item.delay,
                }}
              >
                <span className="chip-icon" role="img" aria-label={item.name}>{item.icon}</span>
                <span className="chip-text">{item.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
