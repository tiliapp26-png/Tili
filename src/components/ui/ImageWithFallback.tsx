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

  // Auto-set loading priority
  const finalLoading = priority ? "eager" : loading;
  const finalFetchPriority = priority ? "high" : fetchPriority;

  // Reset state when src changes
  useEffect(() => {
    setImageState("loading");
    setImageSrc(src);
  }, [src, placeholderSrc]);

  const handleLoad = () => {
    setImageState("loaded");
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
  };

  // Error: a calm branded tile instead of a broken-image icon.
  if (imageState === "error") {
    return (
      <div
        className={className}
        style={{
          backgroundColor: fallbackBgColor,
          backgroundImage: `linear-gradient(135deg, ${fallbackBgColor}, hsl(0 0% 100% / 0.1))`,
          ...(aspectRatio && { aspectRatio }),
        }}
        role="img"
        aria-label={`תמונה: ${alt} (לא זמינה כעת)`}
      >
        <div className="flex items-center justify-center h-full w-full flex-col gap-3">
          <div className="inline-flex items-center justify-center size-12 rounded-lg bg-white/10">
            <span className="text-xl font-bold text-white/60">ט</span>
          </div>
          <span className="text-xs text-white/40">תמונה אינה זמינה כעת</span>
        </div>
      </div>
    );
  }

  // The real image from the start: the browser lazy-loads it natively (only near the
  // viewport), a cached image paints at once, and a soft tint fills the box meanwhile.
  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      style={{
        ...imgStyle,
        backgroundColor: imageState === "loaded" ? undefined : placeholderColor || "var(--muted, #EDE8DC)",
        ...(placeholderSrc && imageState !== "loaded"
          ? { backgroundImage: `url(${placeholderSrc})`, backgroundSize: "cover" }
          : null),
      }}
      sizes={sizes}
      loading={finalLoading}
      decoding={decoding}
      fetchPriority={finalFetchPriority}
      width={width}
      height={height}
      onLoad={handleLoad}
      onError={handleError}
    />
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
    // Keyed on the URL list's content: callers pass a fresh array on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, urls.join("|")]);
}
