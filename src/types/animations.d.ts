/**
 * Global types for Tili Animation System
 */

import type AnimationManager from "@/animations";

declare global {
  interface Window {
    animationManager?: typeof AnimationManager;
  }

  interface HTMLElement {
    "data-animation"?: "ken-burns" | "parallax" | null;
  }
}

export {};
