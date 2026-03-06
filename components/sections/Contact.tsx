"use client";

import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedTitle from '@/components/ui/AnimatedTitle';
import Image from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ContactProps {
  isLoaded?: boolean;
}

const Contact = ({ isLoaded = true }: ContactProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(formRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [isLoaded]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will get back to you within 24 hours.');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  if (!isLoaded) return null;

  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-eveagle-bg-secondary py-24 text-eveagle-text sm:overflow-hidden">
        {/* Left side images */}
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <div className="contact-clip-path-1">
            <Image
              src="/img/portrait_collab.jpg"
              alt="Contact"
              width={400}
              height={500}
              className="size-full object-cover"
            />
          </div>
          <div className="contact-clip-path-2 lg:translate-y-40 translate-y-60">
            <Image
              src="/img/portrait_details.jpg"
              alt="Contact secondary"
              width={400}
              height={500}
              className="size-full object-cover"
            />
          </div>
        </div>

        {/* Right side image */}
        <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
          <div className="absolute md:scale-125">
            <Image
              src="/img/portrait_realworld.jpg"
              alt="Contact partial"
              width={300}
              height={400}
              className="size-full object-cover opacity-50"
            />
          </div>
          <div className="sword-man-clip-path md:scale-125">
            <Image
              src="/img/workspace_scene.jpg"
              alt="Contact main"
              width={400}
              height={500}
              className="size-full object-cover"
            />
          </div>
        </div>

        {/* Center content */}
        <div className="flex flex-col items-center text-center">
          <p className="mb-10 font-general text-[10px] uppercase text-eveagle-accent tracking-[0.3em]">
            Start a Project
          </p>

          <AnimatedTitle
            title="let&#39;s b<b>u</b>ild your <br /> digital <b>f</b>uture t<b>o</b>gether."
            containerClass="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />

          {/* Contact Form */}
          <form 
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-10 w-full max-w-md space-y-4"
          >
            {/* Name */}
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full rounded-full bg-eveagle-bg border border-eveagle-bg-secondary px-6 py-4 text-eveagle-text placeholder:text-eveagle-text-muted/50 focus:outline-none focus:border-eveagle-accent/50 focus:ring-2 focus:ring-eveagle-accent/20 transition-all duration-300"
              />
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full rounded-full bg-eveagle-bg border border-eveagle-bg-secondary px-6 py-4 text-eveagle-text placeholder:text-eveagle-text-muted/50 focus:outline-none focus:border-eveagle-accent/50 focus:ring-2 focus:ring-eveagle-accent/20 transition-all duration-300"
              />
            </div>

            {/* Company */}
            <div>
              <input
                type="text"
                placeholder="Company (Optional)"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full rounded-full bg-eveagle-bg border border-eveagle-bg-secondary px-6 py-4 text-eveagle-text placeholder:text-eveagle-text-muted/50 focus:outline-none focus:border-eveagle-accent/50 focus:ring-2 focus:ring-eveagle-accent/20 transition-all duration-300"
              />
            </div>

            {/* Message */}
            <div>
              <textarea
                placeholder="Tell us about your project"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="w-full rounded-2xl bg-eveagle-bg border border-eveagle-bg-secondary px-6 py-4 text-eveagle-text placeholder:text-eveagle-text-muted/50 focus:outline-none focus:border-eveagle-accent/50 focus:ring-2 focus:ring-eveagle-accent/20 transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button - Pixelated Nintendo 3D Style */}
            <button
              type="submit"
              className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all duration-100 active:translate-y-1"
              style={{
                background: 'linear-gradient(180deg, #FF6B4A 0%, #FF4D2E 100%)',
                boxShadow: `
                  0 4px 0 #CC3D22,
                  0 5px 0 #CC3D22,
                  0 6px 0 #CC3D22,
                  0 7px 0 #CC3D22,
                  0 8px 0 #992D19,
                  0 9px 0 #992D19,
                  0 10px 0 #992D19,
                  0 11px 0 #992D19,
                  0 12px 15px rgba(0, 0, 0, 0.4)
                `,
                imageRendering: 'pixelated',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `
                  0 6px 0 #CC3D22,
                  0 7px 0 #CC3D22,
                  0 8px 0 #CC3D22,
                  0 9px 0 #CC3D22,
                  0 10px 0 #992D19,
                  0 11px 0 #992D19,
                  0 12px 0 #992D19,
                  0 13px 0 #992D19,
                  0 14px 20px rgba(0, 0, 0, 0.4)
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `
                  0 4px 0 #CC3D22,
                  0 5px 0 #CC3D22,
                  0 6px 0 #CC3D22,
                  0 7px 0 #CC3D22,
                  0 8px 0 #992D19,
                  0 9px 0 #992D19,
                  0 10px 0 #992D19,
                  0 11px 0 #992D19,
                  0 12px 15px rgba(0, 0, 0, 0.4)
                `;
              }}
            >
              Send Enquiry
            </button>

            {/* Privacy note */}
            <p className="text-xs text-eveagle-text-muted/60">
              We&apos;ll get back to you within 24 hours. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
