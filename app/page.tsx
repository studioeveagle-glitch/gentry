"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/sections/LoadingScreen";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

// Dynamic imports for performance (code splitting)
const Hero = dynamic(() => import("@/components/sections/Hero"), { ssr: false });
const Agents = dynamic(() => import("@/components/sections/Agents"), { ssr: false });
const Features = dynamic(() => import("@/components/sections/Features"), { ssr: false });
const Story = dynamic(() => import("@/components/sections/Story"), { ssr: false });
const TrustBar = dynamic(() => import("@/components/sections/TrustBar"), { ssr: false });
const Glance = dynamic(() => import("@/components/sections/Glance"), { ssr: false });
const Labels = dynamic(() => import("@/components/sections/Labels"), { ssr: false });
const Updates = dynamic(() => import("@/components/sections/Updates"), { ssr: false });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: false });

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}

      {/* Main Content */}
      <main
        className={`relative min-h-screen w-full overflow-x-hidden bg-eveagle-bg transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Grain Overlay */}
        <div className="grain-overlay" />

        {/* Navigation */}
        <Navbar />

        {/* Sections */}
        <Hero isLoaded={!isLoading} />
        <Agents isLoaded={!isLoading} />
        <Features isLoaded={!isLoading} />
        <Story isLoaded={!isLoading} />
        <TrustBar isLoaded={!isLoading} />
        <Glance isLoaded={!isLoading} />
        <Labels isLoaded={!isLoading} />
        <Updates isLoaded={!isLoading} />
        <Contact isLoaded={!isLoading} />
        <Footer />
      </main>
    </>
  );
}
