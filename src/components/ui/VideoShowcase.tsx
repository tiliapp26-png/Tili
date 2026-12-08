"use client";

import React from "react";

interface VideoShowcaseProps {
  /** Path to MP4 video (primary format) */
  mp4Src: string;
  /** Path to WebM video (fallback format) */
  webmSrc?: string;
  /** Path to poster image (shown before video loads) */
  posterSrc?: string;
  /** Alt text for accessibility */
  alt: string;
  /** CSS class names */
  className?: string;
  /** Whether to loop video */
  loop?: boolean;
  /** Whether to autoplay (requires muted) */
  autoplay?: boolean;
  /** Animation class (e.g., 'animation-ken-burns', 'animation-parallax') */
  animationClass?: string;
  /** Data attribute for JS animation triggers */
  dataAnimation?: "ken-burns" | "parallax" | null;
  /** Optional overlay gradient or content */
  overlay?: React.ReactNode;
}

/**
 * Reusable video component with MP4/WebM support and fallback image.
 * Integrates with Tili's animation system.
 */
export const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  mp4Src,
  webmSrc,
  posterSrc,
  alt,
  className = "w-full h-auto object-cover",
  loop = true,
  autoplay = true,
  animationClass,
  dataAnimation,
  overlay,
}) => {
  return (
    <div className="relative overflow-hidden rounded-lg">
      <video
        autoplay={autoplay}
        muted={autoplay} // Required for autoplay in browsers
        playsinline // Mobile: play inline, not fullscreen
        loop={loop}
        preload="metadata"
        poster={posterSrc}
        className={`${className} ${animationClass || ""}`}
        data-animation={dataAnimation || undefined}
        aria-label={alt}
      >
        {/* WebM first (better compression, modern browsers) */}
        {webmSrc && <source src={webmSrc} type="video/webm" />}
        
        {/* MP4 (best compatibility) */}
        <source src={mp4Src} type="video/mp4" />
        
        {/* Fallback image for browsers without video support */}
        {posterSrc && (
          <img
            src={posterSrc}
            alt={alt}
            className={className}
          />
        )}
      </video>

      {/* Optional overlay (e.g., gradient, content) */}
      {overlay && (
        <div className="absolute inset-0 pointer-events-none">
          {overlay}
        </div>
      )}
    </div>
  );
};

export default VideoShowcase;
