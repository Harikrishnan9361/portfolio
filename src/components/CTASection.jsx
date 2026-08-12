import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Send, Download, Sparkles, Rocket } from 'lucide-react';
import './CTASection.css';

const CTASection = () => {
  // Motion values for subtle 3D tilt on card hover
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateXMouse = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateYMouse = useTransform(x, [-0.5, 0.5], [-6, 6]);

  const rotateX = useSpring(rotateXMouse, { stiffness: 300, damping: 25 });
  const rotateY = useSpring(rotateYMouse, { stiffness: 300, damping: 25 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="cta-section">
      <div className="container">
        <motion.div
          className="cta-card-wrapper"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ perspective: 1000 }}
        >
          <motion.div
            className="cta-card glass-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Fluid Animated Background Gradients & Glow Orbs */}
            <div className="cta-gradient-glow cta-glow-blue" />
            <div className="cta-gradient-glow cta-glow-purple" />
            <div className="cta-gradient-glow cta-glow-cyan" />
            <div className="cta-particles-overlay" />

            {/* Content Core */}
            <div className="cta-content">
              {/* Sparkle Tag */}
              <motion.div
                className="cta-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Rocket size={16} className="badge-icon" />
                <span>CAREER READY & AVAILABLE</span>
              </motion.div>

              {/* Main Heading */}
              <h2 className="cta-title">
                Let's Build Something <span className="gradient-text">Amazing Together.</span>
              </h2>

              {/* Description */}
              <p className="cta-description">
                I'm currently looking for opportunities where I can learn, contribute and build impactful software.
              </p>

              {/* Action Buttons */}
              <div className="cta-buttons">
                <Link to="/contact" className="btn-primary cta-btn">
                  <Send size={18} />
                  <span>Contact Me</span>
                </Link>

                <a
                  href="/resume.pdf"
                  download="Harikrishnan_V_Resume.pdf"
                  className="btn-secondary cta-btn"
                >
                  <Download size={18} />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Glowing Border Frame */}
            <div className="cta-border-glow" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
