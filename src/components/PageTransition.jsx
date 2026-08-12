import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

// Distinct transition variants specified in the step guidelines
const transitionVariants = {
  // Home: Fade + Scale
  '/': {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.02 },
    transition: { duration: 0.45, ease: [0.25, 0.4, 0.25, 1] },
  },
  // About: Slide + Fade
  '/about': {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
    transition: { duration: 0.45, ease: 'easeOut' },
  },
  // Skills: Blur + Fade
  '/skills': {
    initial: { opacity: 0, filter: 'blur(12px)' },
    animate: { opacity: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, filter: 'blur(8px)' },
    transition: { duration: 0.45, ease: 'easeInOut' },
  },
  // Projects: Zoom + 3D
  '/projects': {
    initial: { opacity: 0, scale: 0.88, rotateX: 12 },
    animate: { opacity: 1, scale: 1, rotateX: 0 },
    exit: { opacity: 0, scale: 0.95, rotateX: -8 },
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
  },
  // Articles: Horizontal Slide
  '/articles': {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -60 },
    transition: { duration: 0.45, ease: 'easeInOut' },
  },
  // Coding Profiles: Staggered Scale + Fade
  '/coding-profiles': {
    initial: { opacity: 0, scale: 0.94, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.98, y: -20 },
    transition: { duration: 0.45, ease: 'easeOut' },
  },
  // Contact: Gradient Reveal
  '/contact': {
    initial: { opacity: 0, clipPath: 'circle(0% at 50% 50%)' },
    animate: { opacity: 1, clipPath: 'circle(150% at 50% 50%)' },
    exit: { opacity: 0, clipPath: 'circle(0% at 50% 50%)' },
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
  },
};

const PageTransition = ({ children }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const activeVariant = transitionVariants[currentPath] || transitionVariants['/'];

  // Scroll to top automatically on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  return (
    <motion.div
      key={currentPath}
      initial={activeVariant.initial}
      animate={activeVariant.animate}
      exit={activeVariant.exit}
      transition={activeVariant.transition}
      style={{ width: '100%', transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
