/**
 * Project data and card rendering
 */

export interface Project {
  id: number;
  name: string;
  description: string;
  tags: string[];
  url: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'Particle Universe',
    description: 'Interactive 3D galaxy and particle explorer. Navigate through a vast cosmos of procedurally generated stars and nebulae.',
    tags: ['Three.js', 'WebGL', 'GLSL'],
    url: 'http://100.64.26.104:3401',
  },
  {
    id: 2,
    name: 'Waveform',
    description: 'Real-time audio visualizer that transforms sound into stunning geometric patterns and fluid motion graphics.',
    tags: ['Web Audio API', 'Canvas', 'FFT'],
    url: 'http://100.64.26.104:3402',
  },
  {
    id: 3,
    name: 'Pixel Studio',
    description: 'Full-featured in-browser pixel art editor with layers, animation frames, and export to multiple formats.',
    tags: ['Canvas', 'TypeScript', 'PWA'],
    url: 'http://100.64.26.104:3403',
  },
  {
    id: 4,
    name: 'CodeSnap',
    description: 'Beautiful code screenshot generator with syntax highlighting, custom themes, and carbon-style exports.',
    tags: ['Highlight.js', 'HTML2Canvas', 'React'],
    url: 'http://100.64.26.104:3404',
  },
  {
    id: 5,
    name: 'GitViz',
    description: 'GitHub profile and repository visualizer. See your coding activity, contributions, and language breakdowns.',
    tags: ['GitHub API', 'D3.js', 'Charts'],
    url: 'http://100.64.26.104:3405',
  },
  {
    id: 6,
    name: 'Orbit',
    description: 'Gravity physics sandbox. Simulate planetary orbits, n-body problems, and gravitational lensing effects.',
    tags: ['Canvas', 'Physics', 'Simulation'],
    url: 'http://100.64.26.104:3406',
  },
  {
    id: 7,
    name: 'Fractal Forge',
    description: 'WebGL-powered fractal explorer. Zoom infinitely into Mandelbrot and Julia sets with real-time color mapping.',
    tags: ['WebGL', 'GLSL', 'Shaders'],
    url: 'http://100.64.26.104:3407',
  },
  {
    id: 8,
    name: 'TypeRush',
    description: 'Minimal typing speed test with WPM tracking, accuracy stats, and competitive leaderboard rankings.',
    tags: ['TypeScript', 'LocalStorage', 'PWA'],
    url: 'http://100.64.26.104:3408',
  },
  {
    id: 9,
    name: 'Weather Diorama',
    description: '3D weather visualization that renders real-time weather data into immersive atmospheric scenes.',
    tags: ['Three.js', 'Weather API', '3D'],
    url: 'http://100.64.26.104:3409',
  },
  {
    id: 10,
    name: 'Gradient Lab',
    description: 'CSS gradient generator and color palette explorer. Create, preview, and export beautiful gradients.',
    tags: ['CSS', 'Canvas', 'Color Theory'],
    url: 'http://100.64.26.104:3410',
  },
  {
    id: 11,
    name: 'Neural Sketch',
    description: 'Handwritten digit recognition powered by a neural network trained on MNIST. Draw and see AI predictions in real time.',
    tags: ['ML', 'Canvas', 'TensorFlow.js'],
    url: 'http://100.64.26.104:3411',
  },
  {
    id: 12,
    name: 'Graphite',
    description: 'Knowledge graph wiki. Build interconnected notes and visualize relationships between ideas and concepts.',
    tags: ['D3.js', 'Graph Theory', 'Markdown'],
    url: 'http://100.64.26.104:3412',
  },
];

const TAG_COLORS: Record<string, string> = {
  'Three.js': '#8b5cf6',
  'WebGL': '#6366f1',
  'GLSL': '#a855f7',
  'Web Audio API': '#22d3ee',
  Canvas: '#06b6d4',
  FFT: '#0891b2',
  TypeScript: '#3178c6',
  PWA: '#22c55e',
  'Highlight.js': '#f59e0b',
  HTML2Canvas: '#ef4444',
  React: '#61dafb',
  'GitHub API': '#333',
  'D3.js': '#f97316',
  Charts: '#14b8a6',
  Physics: '#a855f7',
  Simulation: '#06b6d4',
  Shaders: '#8b5cf6',
  LocalStorage: '#eab308',
  'Weather API': '#0ea5e9',
  '3D': '#6366f1',
  CSS: '#3b82f6',
  'Color Theory': '#ec4899',
  ML: '#a855f7',
  'TensorFlow.js': '#ff6f00',
  'Graph Theory': '#14b8a6',
  Markdown: '#e4e4e7',
};

/**
 * Render all project cards into the grid container
 */
export function renderProjects(): void {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  projects.forEach((project) => {
    const card = document.createElement('div');
    card.className = 'project-card';

    const tagsHtml = project.tags
      .map(
        (tag) =>
          `<span class="project-tag" style="--tag-color: ${TAG_COLORS[tag] || '#8b5cf6'}">${tag}</span>`
      )
      .join('');

    card.innerHTML = `
      <span class="project-card-number">${String(project.id).padStart(2, '0')}</span>
      <h3 class="project-card-title">${project.name}</h3>
      <p class="project-card-desc">${project.description}</p>
      <div class="project-card-tags">${tagsHtml}</div>
      <div class="project-card-link" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </div>
    `;

    card.addEventListener('click', () => {
      window.open(project.url, '_blank', 'noopener,noreferrer');
    });

    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Open ${project.name} project`);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.open(project.url, '_blank', 'noopener,noreferrer');
      }
    });

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}
