'use client';

import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { useWindowScroll } from 'react-use';
import { TiLocationArrow } from 'react-icons/ti';
import Button from '@/components/ui/Button';

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

// Font style variations for inline styles
const fontFamilies = [
  "monospace",
  "system-ui",
  "Georgia",
  "Impact",
  "Courier New",
  "Arial Black",
];

const navItems = ['Services', 'Portfolio', 'About', 'Contact'];

const Navbar = () => {
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [displayStudio, setDisplayStudio] = useState("studio");
  const [letterFonts, setLetterFonts] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const targetStudio = "studio";
  const animationRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);
  const navContainerRef = useRef<HTMLDivElement>(null);

  const toggleIndicator = () => {
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollDelta = scrollY - lastScrollY.current;
      setIsScrolled(scrollY > 50);

      // Each letter gets a different font based on scroll + position
      setLetterFonts(
        targetStudio.split("").map((_, i) =>
          Math.floor((scrollY + i * 50) / 100) % fontFamilies.length
        )
      );

      // Trigger letter scramble on significant scroll
      if (Math.abs(scrollDelta) > 5) {
        scrambleText();
      }

      lastScrollY.current = scrollY;
    };

    const scrambleText = () => {
      let iteration = 0;
      const maxIterations = 8;

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      const animate = () => {
        setDisplayStudio(
          targetStudio
            .split("")
            .map((char, index) => {
              if (index < iteration / 2) {
                return targetStudio[index];
              }
              return letters[Math.floor(Math.random() * letters.length)];
            })
            .join("")
        );

        iteration++;

        if (iteration < maxIterations) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setDisplayStudio(targetStudio);
        }
      };

      animate();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Add floating-nav class on scroll
  useEffect(() => {
    if (navContainerRef.current) {
      if (isScrolled) {
        navContainerRef.current.classList.add('floating-nav');
      } else {
        navContainerRef.current.classList.remove('floating-nav');
      }
    }
  }, [isScrolled]);

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7">
            {/* Logo with scramble effect on "studio" */}
            <div className="text-2xl font-black font-zentry text-eveagle-text">
              EVE<b>A</b>GLE<span className="text-eveagle-accent ml-1">
                {displayStudio.split("").map((char, i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: fontFamilies[letterFonts[i] || 0],
                      transition: "font-family 0.3s ease",
                    }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </div>
          </div>

          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className="nav-hover-btn"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={toggleIndicator}
              className="ml-10 flex items-center space-x-0.5"
              aria-label="Toggle menu indicator"
            >
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={clsx('indicator-line', {
                    active: isIndicatorActive,
                  })}
                  style={{
                    animationDelay: `${bar * 0.1}s`,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
