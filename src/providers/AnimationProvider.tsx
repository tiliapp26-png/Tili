"use client";

import React, { useEffect } from "react";
import type AnimationManager from "@/animations";

interface AnimationProviderProps {
  children: React.ReactNode;
}

/**
 * Provider that initializes Tili's animation system globally.
 * Wraps the entire app and sets up Intersection Observer, scroll effects, etc.
 */
export const AnimationProvider: React.FC<AnimationProviderProps> = ({ children }) => {
  useEffect(() => {
    // Animation manager initializes automatically when animations.js is imported
    // This hook ensures the system is set up and available globally
    if (typeof window !== "undefined") {
      // Check if animation manager is available
      if (!window.animationManager) {
        console.warn("⚠️ Animation manager not initialized. Import src/animations.js in your app entry.");
      }
    }

    return () => {
      // Cleanup: destroy observer on unmount
      if (typeof window !== "undefined" && window.animationManager) {
        window.animationManager.destroy?.();
      }
    };
  }, []);

  return <>{children}</>;
};

export default AnimationProvider;
