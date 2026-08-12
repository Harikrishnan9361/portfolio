import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if touch device / mobile screen
    const checkMobile = () => {
      const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
      setIsMobile(isTouch);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if hovering over clickable elements
      const target = e.target;
      const isClickable = target.closest('a, button, input, textarea, .glass-card, [role="button"]');
      setIsHovered(!!isClickable);
    };

    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Outer Glowing Ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
          borderRadius: '50%',
          border: isHovered
            ? '1.5px solid rgba(34, 211, 238, 0.8)'
            : '1.5px solid rgba(79, 140, 255, 0.5)',
          backgroundColor: isHovered ? 'rgba(34, 211, 238, 0.1)' : 'transparent',
          boxShadow: isHovered
            ? '0 0 20px rgba(34, 211, 238, 0.4)'
            : '0 0 10px rgba(79, 140, 255, 0.2)',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
        animate={{
          x: mousePosition.x - (isHovered ? 24 : 14),
          y: mousePosition.y - (isHovered ? 24 : 14),
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.1 }}
      />

      {/* Inner Precision Dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: '#4F8CFF',
          boxShadow: '0 0 8px #4F8CFF',
          pointerEvents: 'none',
          zIndex: 10000,
        }}
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
        }}
        transition={{ type: 'spring', stiffness: 900, damping: 40 }}
      />
    </>
  );
};

export default CustomCursor;
