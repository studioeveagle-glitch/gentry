'use client';

import { ReactNode, useRef, useState } from 'react';
import { TiLocationArrow } from 'react-icons/ti';

interface VideoPreviewProps {
  children: ReactNode;
}

const VideoPreview = ({ children }: VideoPreviewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    videoRef.current?.pause();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      
      <div
        className={`absolute inset-0 bg-black/80 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <TiLocationArrow className="text-eveagle-accent w-8 h-8" />
      </div>

      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        src="/videos/hero-bg.mp4"
        loop
        muted
        playsInline
      />
    </div>
  );
};

export default VideoPreview;
