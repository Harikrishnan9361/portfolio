import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Terminal, Award } from 'lucide-react';
import { codingProfilesData } from '../data/codingProfiles';
import './CodingProfilesSection.css';

// Custom Brand SVGs
const PlatformIcon = ({ type, color = 'currentColor', size = 32 }) => {
  switch (type) {
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 18l6-6-6-6" />
          <path d="M8 6l-6 6 6 6" />
          <path d="M12 4v16" />
        </svg>
      );
    case 'hackerrank':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4v16" />
          <path d="M20 4v16" />
          <path d="M4 12h16" />
        </svg>
      );
    case 'codechef':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 13.8a4.5 4.5 0 1 1 0-7.6M18 13.8a4.5 4.5 0 1 0 0-7.6" />
          <path d="M12 4v16" />
        </svg>
      );
    case 'geeksforgeeks':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 9a2 2 0 1 0 4 0 2 2 0 0 0-4 0" />
          <path d="M5 20a7 7 0 0 1 14 0" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
    default:
      return <Code2 size={size} color={color} />;
  }
};

const CodingProfilesSection = () => {
  return (
    <section className="coding-profiles-section" id="coding-profiles">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">05. COMPETITIVE & CODE</span>
          <h2 className="section-title">
            Coding <span className="gradient-text">Profiles</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        {/* Coding Profiles Grid */}
        <div className="profiles-grid">
          {codingProfilesData.map((profile, idx) => (
            <motion.div
              key={profile.id}
              className="profile-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              style={{
                '--brand-color': profile.brandColor,
                '--brand-glow': profile.glowColor,
              }}
            >
              {/* Profile Top Row */}
              <div className="profile-card-top">
                <div className="profile-icon-box">
                  <PlatformIcon type={profile.iconType} color={profile.brandColor} size={30} />
                </div>
                <span className="profile-platform-name">{profile.platform}</span>
              </div>

              {/* Username Tag */}
              <div className="profile-username-wrapper">
                <span className="username-tag">{profile.username}</span>
              </div>

              {/* Description */}
              <p className="profile-description">{profile.description}</p>

              {/* Visit Profile Action Button */}
              <div className="profile-footer">
                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-visit-profile"
                >
                  <span>Visit Profile</span>
                  <ExternalLink size={16} />
                </a>
              </div>

              {/* Glowing Top-Right Accent */}
              <div className="profile-card-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfilesSection;
