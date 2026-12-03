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
  // Performance optimization props
  fetchPriority?: "high" | "low" | "auto";
  priority?: boolean;
  width?: number;
  height?: number;
  aspectRatio?: string;
  placeholderSrc?: string;
  placeholderColor?: string;
  onLoadingComplete?: () => void;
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
  fetchPriority = "auto",
  priority = false,
  width,
  height,
  aspectRatio,
  placeholderSrc,
  placeholderColor,
  onLoadingComplete,
}: ImageWithFallbackProps) {
  const [imageState, setImageState] = useState<"loading" | "loaded" | "error">(
    "loading"
  );
  const [imageSrc, setImageSrc] = useState(src);
  const [showPlaceholder, setShowPlaceholder] = useState(!!placeholderSrc);

  // Auto-set loading priority
  const finalLoading = priority ? "eager" : loading;
  const finalFetchPriority = priority ? "high" : fetchPriority;

  // Reset state when src changes
  useEffect(() => {
    setImageState("loading");
    setImageSrc(src);
    setShowPlaceholder(!!placeholderSrc);
  }, [src, placeholderSrc]);

  const handleLoad = () => {
    setImageState("loaded");
    setShowPlaceholder(false);
    onLoad?.();
    onLoadingComplete?.();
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

  // Build style object for explicit dimensions
  const imgStyle: React.CSSProperties = {
    objectFit,
    objectPosition,
    ...(width && { width }),
    ...(height && { height }),
  };

  // If image loaded successfully, show it
  if (imageState === "loaded" && !showPlaceholder) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        style={imgStyle}
        sizes={sizes}
        loading={finalLoading}
        decoding={decoding}
        fetchPriority={finalFetchPriority}
        width={width}
        height={height}
      />
    );
  }

  // Show placeholder while loading
  if (showPlaceholder && placeholderSrc) {
    return (
      <div className={className} style={{ position: "relative" }}>
        {/* Placeholder image */}
        <img
          src={placeholderSrc}
          alt=""
          aria-hidden="true"
          className={className}
          style={{
            ...imgStyle,
            filter: "blur(10px)",
            position: "absolute",
            inset: 0,
          }}
          decoding="async"
        />

        {/* Hidden main image to handle loading */}
        <img
          src={imageSrc}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          style={{ display: "none" }}
          loading={finalLoading}
          decoding={decoding}
          fetchPriority={finalFetchPriority}
        />

        {/* Fallback gradient + content */}
        <div
          className={className}
          style={{
            backgroundColor: placeholderColor || fallbackBgColor,
            backgroundImage: `linear-gradient(135deg, ${placeholderColor || fallbackBgColor}, hsl(0 0% 100% / 0.1))`,
            position: "absolute",
            inset: 0,
          }}
          role="img"
          aria-label={`תמונה: ${alt} (טוענת...)`}
        />
      </div>
    );
  }

  // If image failed or loading, show fallback
  return (
    <div
      className={className}
      style={{
        backgroundColor: fallbackBgColor,
        backgroundImage: `linear-gradient(135deg, ${fallbackBgColor}, hsl(0 0% 100% / 0.1))`,
        ...(aspectRatio && { aspectRatio }),
      }}
      role="img"
      aria-label={`תמונה: ${alt} (טוענת...)`}
    >
      {/* Hidden image element to handle loading/error events.
          Must use loading="eager" — browsers skip fetching display:none lazy images,
          which causes onLoad to never fire and the spinner to hang forever. */}
      <img
        src={imageSrc}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        style={{ display: "none" }}
        loading="eager"
        decoding="async"
        fetchPriority="auto"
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

/**
 * Smart Preloading Hook
 * Load images only if they're likely to be needed
 */
export function useSmartImagePreload(
  urls: string[],
  options?: { priority?: "high" | "low"; delay?: number }
) {
  useEffect(() => {
    const { priority = "low", delay = 0 } = options || {};

    const timer = setTimeout(() => {
      if (priority === "high") {
        // High priority: start immediately
        preloadImages(urls);
      } else {
        // Low priority: use requestIdleCallback if available
        if ("requestIdleCallback" in window) {
          requestIdleCallback(() => preloadImages(urls));
        } else {
          // Fallback for browsers without requestIdleCallback
          setTimeout(() => preloadImages(urls), 1000);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [urls, options]);
}

/**
 * Lazy Load Hook Using Intersection Observer
 * Only preload images when they're about to enter viewport
 */
export function useLazyImageLoad(ref: React.RefObject<HTMLElement>, urls: string[]) {
  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // User is about to scroll to this section
            preloadImages(urls);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "100px" } // Start loading 100px before entering viewport
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, urls]);
}
