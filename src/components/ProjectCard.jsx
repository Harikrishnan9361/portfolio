import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';

// Custom Github SVG Icon component
const GithubIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ProjectCard = ({ project, index }) => {
  // Motion values for 3D perspective tilt hover
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateXMouse = useTransform(y, [-0.5, 0.5], [12, -12]);
  const rotateYMouse = useTransform(x, [-0.5, 0.5], [-12, 12]);

  const rotateX = useSpring(rotateXMouse, { stiffness: 300, damping: 25 });
  const rotateY = useSpring(rotateYMouse, { stiffness: 300, damping: 25 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={`project-card-wrapper ${project.featured ? 'featured-project' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        perspective: 1000,
      }}
    >
      <motion.div
        className="project-card glass-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
      >
        {/* Animated Gradient Border Overlay */}
        <div className="card-gradient-border" />

        {/* Project Thumbnail Image Box */}
        <div className="project-image-container">
          <img
            src={project.image}
            alt={project.title}
            className="project-image"
            loading="lazy"
          />
          <div className="project-image-overlay" />

          {/* Featured Badge */}
          {project.featured && (
            <div className="featured-badge">
              <Sparkles size={14} />
              <span>MAIN FEATURED PROJECT</span>
            </div>
          )}
        </div>

        {/* Project Content Body */}
        <div className="project-content">
          <div className="project-category">{project.category}</div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>

          {/* Technology Badges */}
          <div className="project-tech-stack">
            {project.techStack.map((tech) => (
              <motion.span
                key={tech}
                className="tech-badge"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="project-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-project-github"
            >
              <GithubIcon size={18} />
              <span>GitHub</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-project-demo"
            >
              <span>Live Demo</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
