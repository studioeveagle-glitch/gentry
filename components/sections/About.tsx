'use client';

import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
import AnimatedTitle from '@/components/ui/AnimatedTitle';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  isLoaded?: boolean;
}

const About = ({ isLoaded = true }: AboutProps) => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: '#clip',
        start: 'center center',
        end: '+=800 center',
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to('.mask-clip-path', {
      width: '100vw',
      height: '100vh',
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px] text-eveagle-text-muted">
          Welcome to Eveagle Studio
        </p>

        <AnimatedTitle
          title="We craft <b>d</b>igital <br /> experiences that <b>i</b>nspire"
          containerClass="mt-5 !text-eveagle-text text-center"
        />

        <div className="about-subtext">
          <p className="text-eveagle-text">Your Vision, Our Expertise</p>
          <p className="text-eveagle-text-muted">
            Eveagle Studio unites cutting-edge design with technical excellence,
            transforming your ideas into stunning digital realities that captivate
            and convert.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <Image
            src="/img/hero_portrait.jpg"
            alt="About Eveagle Studio"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
