/**
 * ImageWithFallback Component
 * Gracefully handles image loading errors with fallback strategies:
 * 1. Load primary image
 * 2. If fails, show gradient placeholder
 * 3. Never show broken image icon
 */

import { useState, useEffect } from "react";
import { FALLBACK_COLORS } from "@/lib/images/imageConfig";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  objectFit?: "cover" | "contain" | "fill" | "scale-down";
  objectPosition?: string;
  fallbackColor?: "primary" | "secondary" | "background";
  onLoad?: () => void;
  onError?: () => void;
  sizes?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync";
}

export function ImageWithFallback({
  src,
  alt,
  className = "w-full h-full",
  objectFit = "cover",
  objectPosition = "center",
  fallbackColor = "primary",
  onLoad,
  onError,
  sizes,
  loading = "lazy",
  decoding = "async",
}: ImageWithFallbackProps) {
  const [imageState, setImageState] = useState<"loading" | "loaded" | "error">(
    "loading"
  );
  const [imageSrc, setImageSrc] = useState(src);

  // Reset state when src changes
  useEffect(() => {
    setImageState("loading");
    setImageSrc(src);
  }, [src]);

  const handleLoad = () => {
    setImageState("loaded");
    onLoad?.();
  };

  const handleError = () => {
    console.warn(`Image failed to load: ${src}`);
    setImageState("error");
    onError?.();
  };

  const fallbackBgColor =
    fallbackColor === "primary"
      ? FALLBACK_COLORS.primary
      : fallbackColor === "secondary"
        ? FALLBACK_COLORS.secondary
        : FALLBACK_COLORS.background;

  // If image loaded successfully, show it
  if (imageState === "loaded") {
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        style={{
          objectFit,
          objectPosition,
        }}
        sizes={sizes}
        loading={loading}
        decoding={decoding}
      />
    );
  }

  // If image failed or loading, show fallback
  return (
    <div
      className={className}
      style={{
        backgroundColor: fallbackBgColor,
        backgroundImage: `linear-gradient(135deg, ${fallbackBgColor}, hsl(0 0% 100% / 0.1))`,
      }}
      role="img"
      aria-label={`תמונה: ${alt} (טוענת...)`}
    >
      {/* Hidden image element to handle loading/error events */}
      <img
        src={imageSrc}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        style={{ display: "none" }}
        loading={loading}
        decoding={decoding}
      />

      {/* Loading skeleton or placeholder content */}
      {imageState === "loading" && (
        <div className="flex items-center justify-center h-full w-full">
          <div className="flex flex-col items-center gap-2">
            <div className="size-8 rounded-full border-2 border-white/20 border-t-white animate-spin" />
            <span className="text-xs text-white/40">טוענת תמונה...</span>
          </div>
        </div>
      )}

      {/* Error state: Show Tili logo or neutral message */}
      {imageState === "error" && (
        <div className="flex items-center justify-center h-full w-full flex-col gap-3">
          <div className="inline-flex items-center justify-center size-12 rounded-lg bg-white/10">
            <span className="text-xl font-bold text-white/60">ט</span>
          </div>
          <span className="text-xs text-white/40">תמונה אינה זמינה כעת</span>
        </div>
      )}
    </div>
  );
}

/**
 * BatchImagePreloader
 * Preload multiple images in background to catch failures early
 */
export function preloadImages(urls: string[]): Promise<void> {
  const promises = urls.map(
    (url) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.src = url;
        img.onload = () => resolve();
        img.onerror = () => resolve(); // Don't fail batch if one image fails
      })
  );

  return Promise.all(promises).then(() => {});
}

/**
 * useImagePreloader Hook
 * Preload images as a side effect
 */
export function useImagePreloader(urls: string[]) {
  useEffect(() => {
    preloadImages(urls).catch(() => {
      // Silently handle errors - images will fallback if needed
    });
  }, [urls]);
}
