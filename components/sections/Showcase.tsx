"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ShowcaseProps {
  isLoaded?: boolean;
}

export default function Showcase({ isLoaded = true }: ShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  // 15 continuous frames for super smooth video-like scrubbing
  const totalFrames = 15;
  const frames = Array.from({ length: totalFrames }, (_, i) => 
    `/img/showcase/continuous-${String(i + 1).padStart(3, '0')}.jpg`
  );

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      // Text animation
      gsap.to("#showcase-text", {
        opacity: 0,
        y: -100,
        scale: 0.9,
        scrollTrigger: {
          trigger: "#showcase-text",
          start: "top center",
          end: "bottom center",
          scrub: 1,
        },
      });

      // Set initial state
      gsap.set(".showcase-image-container", { 
        width: "24rem",
        height: "60vh", 
        borderRadius: "1.5rem" 
      });

      // Set all frames - only first visible
      frames.forEach((_, i) => {
        gsap.set(`.showcase-frame-${i}`, { 
          opacity: i === 0 ? 1 : 0,
          zIndex: totalFrames - i 
        });
      });

      // Main timeline
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#showcase-image-section",
          start: "center center",
          end: "+=1800",
          scrub: 0.5, // Less scrub delay for snappier response
          pin: true,
        },
      });

      // Expand container
      mainTl.fromTo(".showcase-image-container",
        { 
          width: "24rem",
          height: "60vh", 
          borderRadius: "1.5rem",
        },
        { 
          width: "100vw",
          height: "100vh",
          borderRadius: 0,
          ease: "power2.inOut",
        },
        0
      );

      // SUPER SMOOTH frame transitions - rapid sequential fade
      // Each frame transitions to the next with minimal overlap
      const frameDuration = 0.12; // Very fast transitions for smooth video feel
      
      for (let i = 1; i < totalFrames; i++) {
        const startTime = (i - 1) * frameDuration;
        
        mainTl.to(`.showcase-frame-${i}`, {
          opacity: 1,
          duration: frameDuration,
          ease: "linear",
        }, startTime);
        
        mainTl.to(`.showcase-frame-${i - 1}`, {
          opacity: 0,
          duration: frameDuration,
          ease: "linear",
        }, startTime);
      }

      // Hold last frame briefly, then fade out
      mainTl.to(sectionRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
      }, totalFrames * frameDuration + 0.2);

    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section ref={sectionRef} className="relative w-full bg-eveagle-bg overflow-hidden">
      {/* Text Section */}
      <div id="showcase-text" className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-eveagle-accent">
          Welcome to Eveagle Studio
        </p>

        <h2 className="font-display font-black text-5xl md:text-7xl lg:text-9xl text-eveagle-text special-font text-center leading-[0.9]">
          Craft<b>i</b>ng <br /> Excellence
        </h2>

        <div className="max-w-2xl text-center mt-8">
          <p className="text-eveagle-text text-lg">
            Your Vision, Our Expertise
          </p>
          <p className="text-eveagle-text-muted mt-2">
            Eveagle Studio unites cutting-edge design with technical excellence,
            transforming your ideas into stunning digital realities that captivate
            and convert.
          </p>
        </div>
      </div>

      {/* Image Section */}
      <div id="showcase-image-section" className="h-dvh w-screen relative">
        <div className="showcase-image-container absolute left-1/2 top-0 z-20 h-[60vh] w-96 origin-center -translate-x-1/2 overflow-hidden rounded-3xl md:w-[40vw]">
          {frames.map((src, index) => (
            <div
              key={index}
              className={`showcase-frame showcase-frame-${index} absolute inset-0`}
            >
              <Image
                src={src}
                alt={`Frame ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
