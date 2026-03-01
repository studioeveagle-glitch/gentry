'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface GlanceProps {
  isLoaded?: boolean;
}

const Glance = ({ isLoaded = true }: GlanceProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stat-item',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '50+', label: 'Happy Clients' },
    { value: '8+', label: 'Years Experience' },
    { value: '25+', label: 'Awards Won' },
  ];

  if (!isLoaded) return null;

  return (
    <section
      id="glance"
      ref={sectionRef}
      className="relative w-full bg-eveagle-bg py-24 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-eveagle-bg-secondary to-eveagle-bg opacity-50" />

      <div className="container mx-auto px-6 lg:px-20 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-eveagle-accent">
            By The Numbers
          </span>
          <h2 className="font-display font-bold text-eveagle-text text-4xl md:text-5xl mt-4">
            Results That <span className="text-eveagle-accent">Speak</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item text-center p-6 bg-eveagle-bg-secondary/50 rounded-sm border border-eveagle-bg-secondary hover:border-eveagle-accent/30 transition-all duration-300"
            >
              <div className="font-display text-5xl md:text-6xl font-black text-eveagle-accent mb-2">
                {stat.value}
              </div>
              <div className="font-general text-sm uppercase text-eveagle-text-muted tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Glance;
