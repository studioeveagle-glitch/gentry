'use client';

import { useEffect } from 'react';

interface ScrollProgressProps {
  onProgress?: (progress: number) => void;
}

const ScrollProgress = ({ onProgress }: ScrollProgressProps) => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      const progressBar = document.getElementById('scroll-progress');
      if (progressBar) {
        progressBar.style.setProperty('--scroll-progress', `${progress}%`);
      }
      
      onProgress?.(progress);
    };

    // Throttled scroll listener
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', onScroll);
  }, [onProgress]);

  return null;
};

export default ScrollProgress;
