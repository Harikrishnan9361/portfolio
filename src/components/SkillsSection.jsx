import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Layout,
  FileCode,
  Atom,
  Terminal,
  Server,
  Database,
  GitBranch,
  Layers,
} from 'lucide-react';
import { skillsData, skillCategories } from '../data/skillsData';
import './SkillsSection.css';

// Inline GitHub SVG Icon
const GithubIcon = ({ size = 28, color = 'currentColor' }) => (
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

// Map icon strings to components
const iconMap = {
  Code: Code,
  Layout: Layout,
  FileCode: FileCode,
  Atom: Atom,
  Terminal: Terminal,
  Server: Server,
  Database: Database,
  GitBranch: GitBranch,
  Github: GithubIcon,
};

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">02. WHAT I WORK WITH</span>
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          className="skills-filter-container"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {skillCategories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              <span>{category}</span>
              {activeCategory === category && (
                <motion.div
                  className="filter-active-pill"
                  layoutId="activeFilterPill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Animated Skills Cards Grid */}
        <motion.div className="skills-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const IconComponent = iconMap[skill.iconName] || Layers;

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="skill-card glass-card"
                  style={{
                    '--skill-color': skill.color,
                    '--skill-glow': skill.glowColor,
                  }}
                >
                  <div className="skill-card-top">
                    <div className="skill-icon-wrapper">
                      <IconComponent size={28} color={skill.accentColor || skill.color} />
                    </div>
                    <span className="skill-category-badge">{skill.category}</span>
                  </div>

                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-description">{skill.description}</p>

                  <div className="skill-card-border-glow" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
