import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ResumeSection from '../components/ResumeSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import ArticlesSection from '../components/ArticlesSection';
import CodingProfilesSection from '../components/CodingProfilesSection';
import SocialSection from '../components/SocialSection';
import ContactSection from '../components/ContactSection';
import CTASection from '../components/CTASection';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <AboutSection />
      <ResumeSection />
      <SkillsSection />
      <ProjectsSection />
      <ArticlesSection />
      <CodingProfilesSection />
      <SocialSection />
      <ContactSection />
      <CTASection />
    </div>
  );
};

export default Home;
