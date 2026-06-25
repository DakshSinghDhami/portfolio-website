/**
 * LUCII PORTFOLIO — Main Entry Point
 * Bootstraps the Three.js background, renders projects, and initializes animations.
 */

import './style.css';
import { ParticleGalaxy } from './particles';
import { renderProjects } from './projects';
import {
  setupScrollAnimations,
  animateCounters,
  renderSkillsCloud,
  setupCopyButton,
  setupMobileNav,
  setupNavbarScroll,
  staggerStepCards,
} from './animations';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Three.js particle background
  const canvas = document.getElementById('particles-canvas') as HTMLCanvasElement | null;
  if (canvas) {
    const galaxy = new ParticleGalaxy(canvas);
    // Clean up on page unload
    window.addEventListener('beforeunload', () => galaxy.dispose());
  }

  // 2. Render project cards
  renderProjects();

  // 3. Render skills cloud
  renderSkillsCloud();

  // 4. Setup animations and interactions
  setupScrollAnimations();
  animateCounters();
  setupCopyButton();
  setupMobileNav();
  setupNavbarScroll();
  staggerStepCards();
});

// Export nothing — this is the entry point
export {};
