'use client';

import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
import { useRef } from 'react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface StoryProps {
  isLoaded?: boolean;
}

const Story = ({ isLoaded = true }: StoryProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.to('.story-img-content', {
        scale: 1.2,
        scrollTrigger: {
          trigger: '.story-img-container',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.story-img-mask', {
        clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
        scrollTrigger: {
          trigger: '.story-img-container',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  });

  if (!isLoaded) return null;

  return (
    <section id="story" className="relative h-dvh w-screen overflow-hidden bg-eveagle-bg">
      <div ref={containerRef} className="story-img-container">
        <div className="story-img-mask">
          <Image
            src="/img/approach_portrait.jpg"
            alt="Our Story"
            fill
            className="story-img-content object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="absolute right-0 top-1/2 z-20 flex w-full max-w-md -translate-y-1/2 flex-col gap-6 px-10 text-eveagle-text">
          <p className="font-general text-sm uppercase text-eveagle-accent">
            Our Story
          </p>
          <h2 className="special-font text-5xl font-black md:text-7xl">
            Cr<b>e</b>ating the <br /> Fut<b>u</b>re of <br /> D<b>e</b>sign
          </h2>
          <p className="text-eveagle-text-muted">
            Founded with a passion for pushing creative boundaries, Eveagle Studio
            has grown from a small design collective to a full-service digital
            agency. We blend artistry with technology to create experiences that
            resonate.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 size-full overflow-hidden">
        <div className="flex gap-4 p-4">
          {[
            '/img/portrait_collab.jpg',
            '/img/portrait_details.jpg',
            '/img/portrait_realworld.jpg',
            '/img/portrait_scale.jpg',
          ].map((src, i) => (
            <div key={i} className="gallery-img-container rounded-lg bg-eveagle-bg-tertiary">
              <Image
                src={src}
                alt={`Gallery ${i + 1}`}
                fill
                className="object-cover"
                sizes="256px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Story;
