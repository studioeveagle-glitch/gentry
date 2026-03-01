'use client';

import AnimatedTitle from '@/components/ui/AnimatedTitle';
import Image from 'next/image';

interface ContactProps {
  isLoaded?: boolean;
}

const Contact = ({ isLoaded = true }: ContactProps) => {
  if (!isLoaded) return null;

  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-eveagle-bg-secondary py-24 text-eveagle-text sm:overflow-hidden">
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <div className="contact-clip-path-1">
            <Image
              src="/img/portrait_ship.jpg"
              alt="Contact"
              width={400}
              height={500}
              className="size-full object-cover"
            />
          </div>
          <div className="contact-clip-path-2 lg:translate-y-40 translate-y-60">
            <Image
              src="/img/statement_portrait.jpg"
              alt="Contact secondary"
              width={400}
              height={500}
              className="size-full object-cover"
            />
          </div>
        </div>

        <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
          <div className="absolute md:scale-125">
            <Image
              src="/img/portrait_scale.jpg"
              alt="Contact partial"
              width={300}
              height={400}
              className="size-full object-cover opacity-50"
            />
          </div>
        </div>

        <div className="flex flex-col items-center text-center">
          <p className="mb-10 font-general text-[10px] uppercase text-eveagle-accent">
            Start Your Project
          </p>

          <AnimatedTitle
            title="let&#39;s b<b>u</b>ild your <br /> digital <b>f</b>uture t<b>o</b>gether."
            containerClass="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />

          <form className="mt-10 flex w-full max-w-md flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="form-input"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="form-input"
              required
            />
            <textarea
              placeholder="Tell us about your project"
              rows={4}
              className="form-input"
              required
            />
            <button
              type="submit"
              className="btn-primary mt-4 w-full"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
