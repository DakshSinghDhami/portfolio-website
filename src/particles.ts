/**
 * Three.js Interactive Particle Galaxy Background
 * Renders a rotating galaxy of particles that respond to mouse movement.
 */

import * as THREE from 'three';

interface ParticleOptions {
  count?: number;
  radius?: number;
  branches?: number;
  spin?: number;
  randomness?: number;
  randomnessPower?: number;
  colors?: {
    violet: string;
    cyan: string;
  };
}

export class ParticleGalaxy {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private particles: THREE.Points | null = null;
  private geometry: THREE.BufferGeometry | null = null;
  private material: THREE.PointsMaterial | null = null;
  private canvas: HTMLCanvasElement;
  private mouseX: number = 0;
  private mouseY: number = 0;
  private targetRotationX: number = 0;
  private targetRotationY: number = 0;
  private currentRotationX: number = 0;
  private currentRotationY: number = 0;
  private animationId: number = 0;
  private clock: THREE.Clock;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.clock = new THREE.Clock();

    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(3, 1, 6);
    this.camera.lookAt(0, 0, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);

    // Create galaxy
    this.createGalaxy({
      count: 6000,
      radius: 8,
      branches: 5,
      spin: 1.2,
      randomness: 0.3,
      randomnessPower: 3,
    });

    // Events
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onResize = this.onResize.bind(this);
    document.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('resize', this.onResize);

    // Start animation loop
    this.animate();
  }

  private createGalaxy(options: ParticleOptions): void {
    const { count = 5000, radius = 5, branches = 3, spin = 1, randomness = 0.2, randomnessPower = 3 } = options;

    // Positions
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    const colorViolet = new THREE.Color('#8b5cf6');
    const colorCyan = new THREE.Color('#22d3ee');
    const colorWhite = new THREE.Color('#ffffff');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Radial distance
      const r = Math.random() * radius;

      // Branch angle
      const branchAngle = (i % branches) * ((Math.PI * 2) / branches);

      // Spin
      const spinAngle = r * spin;

      // Randomness
      const randomX = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;
      const randomY = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;
      const randomZ = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;

      // Final position
      positions[i3] = Math.cos(branchAngle + spinAngle) * r + randomX;
      positions[i3 + 1] = randomY * 0.5;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + randomZ;

      // Color — mix between violet, cyan, and white based on distance
      const mixFactor = r / radius;
      let particleColor: THREE.Color;
      if (mixFactor < 0.3) {
        particleColor = colorViolet.clone().lerp(colorWhite, mixFactor * 2);
      } else {
        particleColor = colorWhite.clone().lerp(colorCyan, (mixFactor - 0.3) / 0.7);
      }

      colors[i3] = particleColor.r;
      colors[i3 + 1] = particleColor.g;
      colors[i3 + 2] = particleColor.b;

      // Scale
      scales[i] = 0.1 + Math.random() * 0.4;
    }

    // Geometry
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.geometry.setAttribute('size', new THREE.BufferAttribute(scales, 1));

    // Material
    this.material = new THREE.PointsMaterial({
      size: 0.035,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // Points
    if (this.particles) {
      this.scene.remove(this.particles);
      this.particles.geometry.dispose();
    }

    this.particles = new THREE.Points(this.geometry, this.material);
    this.particles.rotation.x = 0.2;
    this.particles.rotation.y = -0.3;
    this.scene.add(this.particles);
  }

  private onMouseMove(event: MouseEvent): void {
    this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

    // Subtle target rotation based on mouse
    this.targetRotationY = this.mouseX * 0.15;
    this.targetRotationX = this.mouseY * 0.08;
  }

  private onResize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());

    // Smooth rotation interpolation
    this.currentRotationY += (this.targetRotationY - this.currentRotationY) * 0.03;
    this.currentRotationX += (this.targetRotationX - this.currentRotationX) * 0.03;

    if (this.particles) {
      // Slow base rotation
      this.particles.rotation.y += 0.0008;
      // Mouse-driven rotation
      this.particles.rotation.x = 0.2 + this.currentRotationX;
      this.particles.rotation.z = this.currentRotationY * 0.1;
    }

    // Subtle camera float
    const time = this.clock.getElapsedTime();
    this.camera.position.x = 3 + Math.sin(time * 0.1) * 0.3;
    this.camera.position.y = 1 + Math.sin(time * 0.15) * 0.2;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    cancelAnimationFrame(this.animationId);

    document.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('resize', this.onResize);

    if (this.geometry) {
      this.geometry.dispose();
    }
    if (this.material) {
      this.material.dispose();
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
    if (this.particles) {
      this.scene.remove(this.particles);
    }
  }
}
