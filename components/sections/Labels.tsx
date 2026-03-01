'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface LabelsProps {
  isLoaded?: boolean;
}

const Labels = ({ isLoaded = true }: LabelsProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.client-logo',
        { opacity: 0.3, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  // Placeholder client names - replace with actual logos
  const clients = [
    { name: 'TechCorp', initials: 'TC' },
    { name: 'StudioX', initials: 'SX' },
    { name: 'Innovate', initials: 'IN' },
    { name: 'PixelPerfect', initials: 'PP' },
    { name: 'NextGen', initials: 'NG' },
    { name: 'CreativeCo', initials: 'CC' },
  ];

  if (!isLoaded) return null;

  return (
    <section
      id="labels"
      ref={sectionRef}
      className="relative w-full bg-eveagle-bg-secondary py-24 overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-eveagle-accent">
            Our Clients
          </span>
          <h2 className="font-display font-bold text-eveagle-text text-4xl md:text-5xl mt-4">
            Trusted By <span className="text-eveagle-accent">The Best</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
          {clients.map((client, index) => (
            <div
              key={index}
              className="client-logo flex flex-col items-center justify-center p-8 bg-eveagle-bg/50 rounded-sm border border-eveagle-border hover:border-eveagle-accent/50 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-full bg-eveagle-bg-secondary flex items-center justify-center mb-4 group-hover:bg-eveagle-accent transition-colors duration-300">
                <span className="font-display font-bold text-eveagle-text-muted group-hover:text-eveagle-bg text-lg">
                  {client.initials}
                </span>
              </div>
              <span className="font-general text-xs uppercase text-eveagle-text-muted group-hover:text-eveagle-text transition-colors">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Labels;
