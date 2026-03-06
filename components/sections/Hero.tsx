"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  isLoaded?: boolean;
}

const Hero = ({ isLoaded = true }: HeroProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const [loadedVideos, setLoadedVideos] = useState(0);

  // Entry animation
  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.3,
        defaults: { ease: "power2.out" },
      });

      // Video fade in
      tl.fromTo(
        videoRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" }
      )
        // Tag line
        .fromTo(
          tagRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.8"
        )
        // Title
        .fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.4"
        )
        // Subtitle
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.5"
        )
        // CTAs
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        );
    });

    return () => ctx.revert();
  }, [isLoaded]);

  // ZENTRY-STYLE: Clip-path bend on scroll
  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.fromTo(
      "#video-frame",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        borderRadius: "0% 0% 0% 0%",
      },
      {
        clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
        borderRadius: "0% 0% 40% 10%",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: "#video-frame",
          start: "center center",
          end: "bottom center",
          scrub: true,
        },
      }
    );
  });

  // Scroll parallax
  useEffect(() => {
    if (!isLoaded) return;

    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    if (!section || !video || !content) return;

    let rafId: number;
    let isActive = true;

    const handleScroll = () => {
      if (!isActive) return;

      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / rect.height));

      if (progress > 0 && progress <= 1) {
        video.style.transform = `translate3d(0, ${progress * 100}px, 0) scale(${1 + progress * 0.08})`;
        content.style.transform = `translate3d(0, ${progress * 60}px, 0)`;
        content.style.opacity = String(1 - progress * 1.2);
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      isActive = false;
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isLoaded]);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="video-frame"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden rounded-lg bg-eveagle-bg-secondary"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0 will-change-transform">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          style={{ willChange: "transform", transform: "translateZ(0)" }}
          onLoadedData={() => setLoadedVideos((prev) => prev + 1)}
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-eveagle-bg/60 via-eveagle-bg/40 to-eveagle-bg" />
        <div className="absolute inset-0 bg-gradient-to-r from-eveagle-bg/80 via-transparent to-eveagle-bg/60" />
        {/* Bottom fade for smooth transition to Showcase */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-eveagle-bg to-transparent" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-20 will-change-transform"
        style={{ transform: "translateZ(0)" }}
      >
        <div className="max-w-5xl">
          {/* Tag */}
          <div ref={tagRef} className="flex items-center gap-3 mb-8">
            <div className="w-12 h-[2px] bg-eveagle-accent" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-eveagle-accent">
              Creative Studio
            </span>
          </div>

          {/* Headline - Zentry special font style */}
          <h1
            ref={titleRef}
            className="font-display font-bold text-eveagle-text leading-[0.95] tracking-tight mb-8 text-shadow-cinematic special-font"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
          >
            We Build Bran<b>d</b>s
            <br />
            <span className="text-eveagle-accent">That M<b>o</b>ve</span> Pe<b>o</b>ple
          </h1>

          {/* Subhead */}
          <p
            ref={subtitleRef}
            className="text-eveagle-text-muted text-lg md:text-xl max-w-2xl leading-relaxed mb-10 text-shadow-cinematic"
          >
            Eveagle is a creative studio for brand systems, digital experiences,
            and campaigns—crafted with clarity and built to perform.
          </p>

          {/* CTA - GameBoy Style 3D Button */}
          <div ref={ctaRef} className="flex justify-start">
            <button
              onClick={(e) => {
                // First complete the press animation
                e.currentTarget.style.transform = 'translateY(13px)';
                e.currentTarget.style.boxShadow = `
                  0 0px 0 #CC3D22,
                  0 1px 0 #CC3D22,
                  0 2px 0 #CC3D22,
                  0 3px 0 #CC3D22,
                  0 4px 0 #992D19,
                  0 5px 0 #992D19,
                  0 6px 0 #992D19,
                  0 7px 0 #992D19,
                  0 8px 10px rgba(0, 0, 0, 0.5)
                `;
                
                // Wait for click animation to finish, then scroll
                setTimeout(() => {
                  const contactSection = document.querySelector('#contact');
                  contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 150);
              }}
              className="gameboy-btn relative inline-flex items-center justify-center px-10 py-4 text-base font-bold uppercase tracking-wider text-white transition-all duration-75 cursor-pointer"
              style={{
                background: 'linear-gradient(180deg, #FF6B4A 0%, #FF4D2E 100%)',
                boxShadow: `
                  0 5px 0 #CC3D22,
                  0 6px 0 #CC3D22,
                  0 7px 0 #CC3D22,
                  0 8px 0 #CC3D22,
                  0 9px 0 #992D19,
                  0 10px 0 #992D19,
                  0 11px 0 #992D19,
                  0 12px 0 #992D19,
                  0 13px 20px rgba(0, 0, 0, 0.5)
                `,
                imageRendering: 'pixelated',
                borderRadius: '8px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `
                  0 8px 0 #CC3D22,
                  0 9px 0 #CC3D22,
                  0 10px 0 #CC3D22,
                  0 11px 0 #CC3D22,
                  0 12px 0 #992D19,
                  0 13px 0 #992D19,
                  0 14px 0 #992D19,
                  0 15px 0 #992D19,
                  0 16px 25px rgba(0, 0, 0, 0.5)
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `
                  0 5px 0 #CC3D22,
                  0 6px 0 #CC3D22,
                  0 7px 0 #CC3D22,
                  0 8px 0 #CC3D22,
                  0 9px 0 #992D19,
                  0 10px 0 #992D19,
                  0 11px 0 #992D19,
                  0 12px 0 #992D19,
                  0 13px 20px rgba(0, 0, 0, 0.5)
                `;
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(13px)';
                e.currentTarget.style.boxShadow = `
                  0 0px 0 #CC3D22,
                  0 1px 0 #CC3D22,
                  0 2px 0 #CC3D22,
                  0 3px 0 #CC3D22,
                  0 4px 0 #992D19,
                  0 5px 0 #992D19,
                  0 6px 0 #992D19,
                  0 7px 0 #992D19,
                  0 8px 10px rgba(0, 0, 0, 0.5)
                `;
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `
                  0 8px 0 #CC3D22,
                  0 9px 0 #CC3D22,
                  0 10px 0 #CC3D22,
                  0 11px 0 #CC3D22,
                  0 12px 0 #992D19,
                  0 13px 0 #992D19,
                  0 14px 0 #992D19,
                  0 15px 0 #992D19,
                  0 16px 25px rgba(0, 0, 0, 0.5)
                `;
              }}
            >
              Book a Call
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-eveagle-text-muted">
            Scroll
          </span>
          <div className="w-[1px] h-12 bg-eveagle-text-muted/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-4 bg-eveagle-accent animate-bounce" />
          </div>
        </div>
      </div>

      {/* Side Stats */}
      <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8">
        <div className="text-right">
          <div className="font-display text-3xl font-bold text-eveagle-text">
            10+
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-eveagle-text-muted">
            Years
          </div>
        </div>
        <div className="text-right">
          <div className="font-display text-3xl font-bold text-eveagle-text">
            200+
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-eveagle-text-muted">
            Projects
          </div>
        </div>
        <div className="text-right">
          <div className="font-display text-3xl font-bold text-eveagle-text">
            50+
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-eveagle-text-muted">
            Clients
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
