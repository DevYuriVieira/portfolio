import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  ViewChild,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type {
  BufferAttribute,
  BufferGeometry,
  Material,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Raycaster,
  Scene,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';

type ThreeModule = typeof import('three');

@Component({
  selector: 'app-hero-particles-visual',
  template: `<canvas #canvas class="hero-canvas" aria-hidden="true"></canvas>`,
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
      touch-action: none;
    }
    .hero-canvas {
      width: 100%;
      height: 100%;
      display: block;
      cursor: grab;

      &:active {
        cursor: grabbing;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroParticlesVisual implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  private renderer: WebGLRenderer | null = null;
  private scene: Scene | null = null;
  private camera: PerspectiveCamera | null = null;
  private animationId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private startTime = 0;
  private isVisible = true;
  private isMotionPaused = false;
  private isDocumentHidden = false;

  private particleGeo: BufferGeometry | null = null;
  private particleMat: PointsMaterial | null = null;
  private particles: Points | null = null;
  private basePositions: Float32Array | null = null;
  private currentPositions: Float32Array | null = null;
  private velocities: Float32Array | null = null;
  private count = 2400;

  private readonly morphWords = ['JAVA', 'SPRING', 'C#', '.NET', 'TYPESCRIPT', 'REACT', 'ANGULAR', 'BUILD', 'YURI'];
  private wordTargets: Float32Array[] = [];

  private isDragging = false;
  private previousPointer = { x: 0, y: 0 };
  private pointerPos: Vector2 | null = null;
  private pointerVel: Vector2 | null = null;
  private rotationTarget = { x: 0, y: 0 };
  private rotationCurrent = { x: 0, y: 0 };

  private raycaster: Raycaster | null = null;
  private scratchParticleVec: Vector3 | null = null;
  private scratchClosestVec: Vector3 | null = null;

  private disposables: (BufferGeometry | Material | Texture)[] = [];
  private destroyed = false;
  private idleCallbackId: number | null = null;
  private initFallbackTimerId: ReturnType<typeof setTimeout> | null = null;
  private wordIdleCallbackId: number | null = null;
  private wordFallbackTimerId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    if (this.prefersReducedMotion()) return;

    this.isMotionPaused =
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('a11y-pause-animations');

    this.zone.runOutsideAngular(() => {
      const start = () => {
        if (this.destroyed) return;
        void this.loadAndInitScene();
      };

      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        this.idleCallbackId = window.requestIdleCallback(start, { timeout: 2000 });
      } else {
        this.initFallbackTimerId = setTimeout(start, 0);
      }
    });
  }

  private async loadAndInitScene(): Promise<void> {
    try {
      const three = await import('three');
      if (this.destroyed) return;

      this.initScene(three);
      if (!this.renderer) return;

      this.generateWordTargets();
      this.createParticleLattice(three);
      this.setupResizeObserver();
      this.setupVisibilityObserver();
      this.setupPointerEvents();
      this.renderFrame();
      this.startLoop();
    } catch {}
  }

  private startLoop(): void {
    if (
      this.destroyed ||
      this.animationId !== null ||
      !this.isVisible ||
      this.isMotionPaused ||
      this.isDocumentHidden ||
      !this.renderer
    ) {
      return;
    }
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  private stopLoop(): void {
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;

    if (this.idleCallbackId !== null && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
      window.cancelIdleCallback(this.idleCallbackId);
      this.idleCallbackId = null;
    }
    if (this.initFallbackTimerId !== null) {
      clearTimeout(this.initFallbackTimerId);
      this.initFallbackTimerId = null;
    }
    if (this.wordIdleCallbackId !== null && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
      window.cancelIdleCallback(this.wordIdleCallbackId);
      this.wordIdleCallbackId = null;
    }
    if (this.wordFallbackTimerId !== null) {
      clearTimeout(this.wordFallbackTimerId);
      this.wordFallbackTimerId = null;
    }
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.removePointerEvents();

    this.disposables.forEach((d) => d.dispose());
    this.disposables = [];

    this.renderer?.dispose();
    this.scene?.clear();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.pointerPos = null;
    this.pointerVel = null;
    this.raycaster = null;
    this.scratchParticleVec = null;
    this.scratchClosestVec = null;
  }

  private initScene(three: ThreeModule): void {
    const canvas = this.canvasRef.nativeElement;
    const width = canvas.clientWidth || 500;
    const height = canvas.clientHeight || 450;

    this.startTime = performance.now();

    this.pointerPos = new three.Vector2(9999, 9999);
    this.pointerVel = new three.Vector2(0, 0);
    this.raycaster = new three.Raycaster();
    this.scratchParticleVec = new three.Vector3();
    this.scratchClosestVec = new three.Vector3();

    this.scene = new three.Scene();
    this.camera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 10);

    this.renderer = new three.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.setClearColor(0x000000, 0);
  }

  private generateSingleWordTarget(word: string, ctx: CanvasRenderingContext2D): Float32Array {
    ctx.clearRect(0, 0, 256, 128);
    ctx.fillStyle = '#ffffff';
    const fontSize = word.length > 7 ? 32 : 44;
    ctx.font = `900 ${fontSize}px monospace, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(word, 128, 64);

    const imgData = ctx.getImageData(0, 0, 256, 128);
    const data = imgData.data;
    const validPoints: { x: number; y: number }[] = [];

    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 256; x += 2) {
        const alpha = data[(y * 256 + x) * 4 + 3];
        if (alpha > 128) {
          validPoints.push({
            x: ((x - 128) / 128) * 3.8,
            y: -((y - 64) / 64) * 1.4,
          });
        }
      }
    }

    const targetPositions = new Float32Array(this.count * 3);
    const pointsCount = validPoints.length;

    for (let i = 0; i < this.count; i++) {
      const point = pointsCount > 0 ? validPoints[i % pointsCount] : { x: 0, y: 0 };
      const zDepth = (Math.random() - 0.5) * 0.2;

      targetPositions[i * 3] = point.x + (Math.random() - 0.5) * 0.03;
      targetPositions[i * 3 + 1] = point.y + (Math.random() - 0.5) * 0.03;
      targetPositions[i * 3 + 2] = zDepth;
    }

    return targetPositions;
  }

  private generateWordTargets(): void {
    if (typeof document === 'undefined') return;

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    this.wordTargets = new Array(this.morphWords.length);
    this.wordTargets[0] = this.generateSingleWordTarget(this.morphWords[0], ctx);

    let nextIdx = 1;
    const scheduleNext = () => {
      if (this.destroyed || nextIdx >= this.morphWords.length) return;
      const work = () => {
        if (this.destroyed || !ctx) return;
        this.wordTargets[nextIdx] = this.generateSingleWordTarget(this.morphWords[nextIdx], ctx);
        nextIdx++;
        scheduleNext();
      };
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        this.wordIdleCallbackId = window.requestIdleCallback(work);
      } else {
        this.wordFallbackTimerId = setTimeout(work, 60);
      }
    };
    scheduleNext();
  }

  private createParticleLattice(three: ThreeModule): void {
    if (!this.scene) return;

    this.basePositions = new Float32Array(this.count * 3);
    this.currentPositions = new Float32Array(this.count * 3);
    this.velocities = new Float32Array(this.count * 3);

    const colors = new Float32Array(this.count * 3);
    const accentColor = new three.Color(0x0066ff);
    const secondaryColor = new three.Color(0xa1a1aa);

    const side = Math.floor(Math.sqrt(this.count));
    let idx = 0;

    for (let i = 0; i < side; i++) {
      for (let j = 0; j < side; j++) {
        if (idx >= this.count) break;

        const u = (i / side) * Math.PI * 2;
        const v = (j / side) * Math.PI - Math.PI / 2;

        const r = 2.8 + Math.sin(u * 3 + v * 2) * 0.4;
        const x = r * Math.cos(v) * Math.cos(u);
        const y = r * Math.cos(v) * Math.sin(u);
        const z = r * Math.sin(v) * 0.7;

        this.basePositions[idx * 3] = x;
        this.basePositions[idx * 3 + 1] = y;
        this.basePositions[idx * 3 + 2] = z;

        this.currentPositions[idx * 3] = x;
        this.currentPositions[idx * 3 + 1] = y;
        this.currentPositions[idx * 3 + 2] = z;

        const mixRatio = (y + 2.5) / 5.0;
        const c = secondaryColor.clone().lerp(accentColor, Math.max(0, Math.min(1, mixRatio)));

        colors[idx * 3] = c.r;
        colors[idx * 3 + 1] = c.g;
        colors[idx * 3 + 2] = c.b;

        idx++;
      }
    }

    this.particleGeo = new three.BufferGeometry();
    this.particleGeo.setAttribute('position', new three.BufferAttribute(this.currentPositions, 3));
    this.particleGeo.setAttribute('color', new three.BufferAttribute(colors, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.4, 'rgba(0, 102, 255, 0.8)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(32, 32, 32, 0, Math.PI * 2);
    ctx.fill();

    const texture = new three.CanvasTexture(canvas);
    this.disposables.push(texture);

    this.particleMat = new three.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      map: texture,
      transparent: true,
      opacity: 0.85,
      blending: three.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.disposables.push(this.particleGeo, this.particleMat);

    this.particles = new three.Points(this.particleGeo, this.particleMat);
    this.particles.position.set(0, 0.85, 0);
    this.scene.add(this.particles);
  }

  private animate(): void {
    this.animationId = null;

    if (this.destroyed || !this.isVisible || this.isMotionPaused || this.isDocumentHidden) return;
    if (!this.scene || !this.camera || !this.renderer || !this.particles) return;

    this.animationId = requestAnimationFrame(() => this.animate());

    const elapsed = (performance.now() - this.startTime) / 1000;
    const CYCLE_DURATION = 7.5;
    const MORPH_HOLD_DURATION = 3.0;
    const cycleTime = elapsed % CYCLE_DURATION;
    const isWordActive = cycleTime < MORPH_HOLD_DURATION;

    if (!this.isDragging) {
      if (isWordActive) {
        this.rotationTarget.x = 0;
        this.rotationTarget.y = 0;
      } else {
        this.rotationTarget.y += 0.003;
        this.rotationTarget.x = Math.sin(elapsed * 0.5) * 0.15;
      }
    }

    this.rotationCurrent.x += (this.rotationTarget.x - this.rotationCurrent.x) * 0.08;
    this.rotationCurrent.y += (this.rotationTarget.y - this.rotationCurrent.y) * 0.08;

    this.particles.rotation.x = this.rotationCurrent.x;
    this.particles.rotation.y = this.rotationCurrent.y;

    this.updateParticlePhysics(elapsed, isWordActive);
    this.renderFrame();
  }

  private updateParticlePhysics(elapsed: number, isWordActive: boolean): void {
    if (
      !this.basePositions ||
      !this.currentPositions ||
      !this.velocities ||
      !this.particleGeo ||
      !this.particles ||
      !this.pointerPos ||
      !this.pointerVel ||
      !this.raycaster ||
      !this.scratchParticleVec ||
      !this.scratchClosestVec
    ) {
      return;
    }

    const posAttr = this.particleGeo.attributes['position'] as BufferAttribute;
    const pointerActive = this.pointerPos.x < 10 && this.pointerPos.y < 10;
    if (pointerActive) {
      this.raycaster.setFromCamera(this.pointerPos, this.camera!);
      this.particles.updateMatrixWorld();
    }

    const ray = this.raycaster.ray;
    const matrixWorld = this.particles.matrixWorld;
    const damp = 0.92;
    const spring = 0.04;

    const CYCLE_DURATION = 7.5;
    const wordIdx = Math.floor((elapsed / CYCLE_DURATION) % this.morphWords.length);
    const currentWordTarget = this.wordTargets[wordIdx];

    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;

      const bx = this.basePositions[idx];
      const by = this.basePositions[idx + 1];
      const bz = this.basePositions[idx + 2];

      const isDynamicParticle = i % 2 === 0;
      const waveMult = isDynamicParticle ? 0.16 : 0.08;
      const freq = isDynamicParticle ? 2.6 : 1.8;
      const wave = Math.sin(elapsed * freq + bx * 1.8 + by * 1.8) * waveMult;

      let targetX = bx + wave * (bx / 2.8);
      let targetY = by + wave * (by / 2.8);
      let targetZ = bz + wave;

      if (isWordActive && currentWordTarget && currentWordTarget.length > idx) {
        const wx = currentWordTarget[idx];
        const wy = currentWordTarget[idx + 1];
        const wz = currentWordTarget[idx + 2];

        targetX = wx;
        targetY = wy;
        targetZ = wz + Math.sin(elapsed * 2 + i) * 0.02;
      }

      const cx = this.currentPositions[idx];
      const cy = this.currentPositions[idx + 1];
      const cz = this.currentPositions[idx + 2];

      if (pointerActive) {
        this.scratchParticleVec.set(cx, cy, cz).applyMatrix4(matrixWorld);
        const distToRay = ray.distanceToPoint(this.scratchParticleVec);

        if (distToRay < 2.0) {
          const force = (1 - distToRay / 2.0) * (this.isDragging ? 0.35 : 0.15);
          ray.closestPointToPoint(this.scratchParticleVec, this.scratchClosestVec);
          const dir = this.scratchParticleVec.sub(this.scratchClosestVec).normalize();

          this.velocities[idx] += dir.x * force + this.pointerVel.x * force * 0.1;
          this.velocities[idx + 1] += dir.y * force + this.pointerVel.y * force * 0.1;
          this.velocities[idx + 2] += dir.z * force;
        }
      }

      const fx = (targetX - cx) * spring;
      const fy = (targetY - cy) * spring;
      const fz = (targetZ - cz) * spring;

      this.velocities[idx] = (this.velocities[idx] + fx) * damp;
      this.velocities[idx + 1] = (this.velocities[idx + 1] + fy) * damp;
      this.velocities[idx + 2] = (this.velocities[idx + 2] + fz) * damp;

      this.currentPositions[idx] += this.velocities[idx];
      this.currentPositions[idx + 1] += this.velocities[idx + 1];
      this.currentPositions[idx + 2] += this.velocities[idx + 2];
    }

    posAttr.needsUpdate = true;
    this.pointerVel.set(0, 0);
  }

  private renderFrame(): void {
    if (this.scene && this.camera && this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private readonly onPointerDown = (e: PointerEvent): void => {
    this.isDragging = true;
    this.previousPointer = { x: e.clientX, y: e.clientY };
    this.updatePointerCoords(e);
  };

  private readonly onPointerMove = (e: PointerEvent): void => {
    if (this.isDragging) {
      const dx = e.clientX - this.previousPointer.x;
      const dy = e.clientY - this.previousPointer.y;

      this.rotationTarget.y += dx * 0.008;
      this.rotationTarget.x += dy * 0.008;

      this.pointerVel?.set(dx * 0.02, -dy * 0.02);
      this.previousPointer = { x: e.clientX, y: e.clientY };
    }
    this.updatePointerCoords(e);
  };

  private readonly onPointerUp = (): void => {
    this.isDragging = false;
  };

  private readonly onPointerLeave = (): void => {
    this.isDragging = false;
    this.pointerPos?.set(9999, 9999);
  };

  private readonly onA11yMotion = (e: Event): void => {
    const detail = (e as CustomEvent<{ paused?: boolean }>).detail;
    this.isMotionPaused = Boolean(detail?.paused);
    if (this.isMotionPaused) {
      this.stopLoop();
    } else {
      this.startLoop();
    }
  };

  private readonly onVisibilityChange = (): void => {
    this.isDocumentHidden = document.hidden;
    if (this.isDocumentHidden) {
      this.stopLoop();
    } else {
      this.startLoop();
    }
  };

  private updatePointerCoords(e: PointerEvent): void {
    if (!this.pointerPos) return;
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    this.pointerPos.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerPos.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private setupPointerEvents(): void {
    const canvas = this.canvasRef.nativeElement;
    canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointerleave', this.onPointerLeave);
    window.addEventListener('portfolio:a11y-motion', this.onA11yMotion);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  private removePointerEvents(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (canvas) {
      canvas.removeEventListener('pointerdown', this.onPointerDown);
      canvas.removeEventListener('pointerleave', this.onPointerLeave);
    }
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('portfolio:a11y-motion', this.onA11yMotion);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
  }

  private setupVisibilityObserver(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    const canvas = this.canvasRef.nativeElement;
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      this.isVisible = entry.isIntersecting;
      if (this.isVisible) {
        this.startLoop();
      } else {
        this.stopLoop();
      }
    });
    this.intersectionObserver.observe(canvas);
  }

  private setupResizeObserver(): void {
    if (typeof ResizeObserver === 'undefined') return;
    const canvas = this.canvasRef.nativeElement;
    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0 && this.camera && this.renderer) {
          this.camera.aspect = width / height;
          this.camera.updateProjectionMatrix();
          this.renderer.setSize(width, height);
        }
      }
    });
    this.resizeObserver.observe(canvas);
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}
