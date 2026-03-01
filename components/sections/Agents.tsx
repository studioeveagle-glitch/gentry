"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AgentsProps {
  isLoaded?: boolean;
}

const Agents = ({ isLoaded = true }: AgentsProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      // Set initial state - cards hidden
      gsap.set(cardsRef.current, { y: 150, opacity: 0 });

      // Create timeline that pins THIS section only
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "+=3000",
          scrub: 1,
          pin: true,
          pinSpacing: true,  // Adds space so Features can't overlap
        },
      });

      // Stack cards sequentially through the scroll
      tl.to(cardsRef.current[0], {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power2.out",
      }, 0)
      .to(cardsRef.current[1], {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power2.out",
      }, 0.25)
      .to(cardsRef.current[2], {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power2.out",
      }, 0.5)
      .to(cardsRef.current[3], {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power2.out",
      }, 0.75);
      // Timeline continues to end (3000px total)
      // Last 25% holds all cards stacked before pin releases
    });

    return () => ctx.revert();
  }, [isLoaded]);

  const agents = [
    { id: "arch", icon: Zap, number: "01", name: "Architecture Agent", color: "#3B82F6", desc: "Designs APIs & data models" },
    { id: "code", icon: Zap, number: "02", name: "Code Agent", color: "#60A5FA", desc: "Writes production code" },
    { id: "test", icon: Zap, number: "03", name: "QA Agent", color: "#93C5FD", desc: "Auto-tests everything" },
    { id: "deploy", icon: Zap, number: "04", name: "DevOps Agent", color: "#2563EB", desc: "Deploys to production" },
  ];

  return (
    <div ref={sectionRef} className="relative w-full bg-eveagle-bg">
      <div className="flex flex-col items-center px-6 pt-12 pb-32">
        {/* Title */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-eveagle-accent">
            The Engine
          </span>
          <h2 className="font-display font-bold text-eveagle-text text-3xl md:text-4xl mt-4 mb-6">
            Meet Your <span className="text-eveagle-accent">AI Workforce</span>
          </h2>
          <p className="text-eveagle-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Eight specialized agents working in perfect synchronization.
          </p>
        </div>

        {/* Cards container */}
        <div className="relative w-full max-w-3xl h-[320px]">
          {agents.map((agent, index) => (
            <div
              key={agent.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="absolute w-full h-full flex flex-col items-center justify-center p-8 rounded-lg"
              style={{
                top: 0,
                left: 0,
                zIndex: index + 1,
                backgroundColor: '#0a0a0c',
                border: `3px solid ${agent.color}`,
              }}
            >
              <div className="text-6xl font-black font-mono mb-4" style={{ color: agent.color, opacity: 0.3 }}>
                {agent.number}
              </div>
              <div className="w-24 h-24 rounded-lg flex items-center justify-center mb-6" style={{ backgroundColor: agent.color }}>
                <agent.icon size={56} style={{ color: '#fff', strokeWidth: 1 }} />
              </div>
              <div className="text-center">
                <h3 className="font-display font-bold text-eveagle-text text-2xl mb-3">{agent.name}</h3>
                <p className="text-eveagle-text-muted text-base max-w-xl">{agent.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Agents;
