"use client";

import React, { useEffect, useRef, useState } from "react";

interface VideoShowcaseProps {
  /** Path to MP4 video (primary format for compatibility) */
  mp4Src: string;
  /** Path to WebM video (lighter format, modern browsers) */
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
  autoPlay?: boolean;
  /** Always muted (required for autoplay) */
  muted?: boolean;
  /** Play inline on mobile */
  playsInline?: boolean;
  /** Preload strategy: 'metadata' | 'none' | 'auto' */
  preload?: "metadata" | "none" | "auto";
  /** Animation class (e.g., 'animation-ken-burns', 'animation-parallax') */
  animationClass?: string;
  /** Data attribute for JS animation triggers */
  dataAnimation?: "ken-burns" | "parallax" | null;
  /** Optional overlay gradient or content */
  overlay?: React.ReactNode;
}

/**
 * Reusable video component with MP4/WebM support, fallback image, and accessibility.
 * Respects prefers-reduced-motion for accessibility.
 * Integrates with Tili's animation system.
 */
export const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  mp4Src,
  webmSrc,
  posterSrc,
  alt,
  className = "w-full h-auto object-cover",
  loop = true,
  autoPlay = true,
  muted = true,
  playsInline = true,
  preload = "metadata",
  animationClass,
  dataAnimation,
  overlay,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    // Listen for changes
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;

    if (prefersReducedMotion) {
      // Stop autoplay and animation when reduce-motion is on
      videoRef.current.autoplay = false;
      videoRef.current.pause();
    } else {
      // Resume autoplay when reduce-motion is off
      if (autoPlay) {
        videoRef.current.autoplay = true;
        videoRef.current.play().catch(() => {
          // Silently fail if autoplay is blocked (browser policy)
        });
      }
    }
  }, [prefersReducedMotion, autoPlay]);

  // Disable animation when reduce-motion is active
  const effectiveAnimationClass = prefersReducedMotion ? "" : animationClass;

  return (
    <div className="relative overflow-hidden rounded-lg">
      <video
        ref={videoRef}
        autoPlay={autoPlay && !prefersReducedMotion}
        muted={muted}
        playsInline={playsInline}
        loop={loop}
        preload={preload}
        poster={posterSrc}
        className={`${className} ${effectiveAnimationClass || ""}`}
        data-animation={dataAnimation || undefined}
        aria-label={alt}
      >
        {/* MP4 first (better compatibility and streaming) */}
        <source src={mp4Src} type="video/mp4" />

        {/* WebM as fallback (lighter format for modern browsers) */}
        {webmSrc && <source src={webmSrc} type="video/webm" />}
        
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
