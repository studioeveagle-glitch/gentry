'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface UpdatesProps {
  isLoaded?: boolean;
}

const Updates = ({ isLoaded = true }: UpdatesProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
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

  const projects = [
    {
      title: 'Brand Evolution',
      category: 'Branding',
      image: '/img/portrait_collab.jpg',
      date: '2025',
    },
    {
      title: 'Digital Experience',
      category: 'Web Design',
      image: '/img/portrait_details.jpg',
      date: '2025',
    },
    {
      title: 'Motion Study',
      category: 'Animation',
      image: '/img/portrait_realworld.jpg',
      date: '2024',
    },
  ];

  if (!isLoaded) return null;

  return (
    <section
      id="updates"
      ref={sectionRef}
      className="relative w-full bg-eveagle-bg py-24 overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-eveagle-accent">
            Latest Work
          </span>
          <h2 className="font-display font-bold text-eveagle-text text-4xl md:text-5xl mt-4">
            Featured <span className="text-eveagle-accent">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group relative overflow-hidden rounded-sm bg-eveagle-bg-secondary border border-eveagle-border hover:border-eveagle-accent/30 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-eveagle-bg-secondary to-transparent opacity-60" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-eveagle-accent">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-eveagle-text-muted">
                    {project.date}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-eveagle-text group-hover:text-eveagle-accent transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Updates;
