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

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  angle: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  hue: number;
}

@Component({
  selector: 'app-interactive-particles',
  template: `<canvas #canvas class="particles-bg" aria-hidden="true"></canvas>`,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }
    .particles-bg {
      width: 100%;
      height: 100%;
      display: block;
      opacity: 0.95;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InteractiveParticles implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  private ctx: CanvasRenderingContext2D | null = null;
  private animationId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private isMotionPaused = false;
  private isDocumentHidden = false;
  private lastInnerWidth = 0;

  private particles: Particle[] = [];
  private particleSprites: HTMLCanvasElement[] = [];
  private count = 83;
  private width = 0;
  private height = 0;

  private mouse = {
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    isDown: false,
    prevX: -9999,
    prevY: -9999,
  };

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;
    if (this.prefersReducedMotion()) return;

    this.isMotionPaused =
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('a11y-pause-animations');

    this.zone.runOutsideAngular(() => {
      this.initCanvas();
      this.initSprites();
      this.lastInnerWidth = this.width;
      this.createParticles();
      this.setupEvents();
      this.startLoop();
    });
  }

  private initSprites(): void {
    const hues = [194, 202, 210, 218];
    this.particleSprites = hues.map((hue) => {
      const sprite = document.createElement('canvas');
      sprite.width = 64;
      sprite.height = 64;
      const sctx = sprite.getContext('2d');
      if (sctx) {
        const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, `hsla(${hue}, 100%, 85%, 1)`);
        grad.addColorStop(0.4, `hsla(${hue}, 100%, 55%, 0.75)`);
        grad.addColorStop(1, `hsla(${hue}, 100%, 50%, 0)`);
        sctx.fillStyle = grad;
        sctx.beginPath();
        sctx.arc(32, 32, 32, 0, Math.PI * 2);
        sctx.fill();
      }
      return sprite;
    });
  }

  ngOnDestroy(): void {
    this.stopLoop();
    this.resizeObserver?.disconnect();
    this.removeEvents();
  }

  private startLoop(): void {
    if (this.animationId !== null || this.isMotionPaused || this.isDocumentHidden) return;
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  private stopLoop(): void {
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    this.resizeCanvas();
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = this.width * dpr;
    canvas.height = this.height * dpr;

    if (this.ctx) {
      this.ctx.scale(dpr, dpr);
    }
  }

  private createParticles(): void {
    const width = this.width || window.innerWidth;
    const height = this.height || window.innerHeight;
    this.particles = [];

    this.count = width < 768 ? 30 : 83;

    for (let i = 0; i < this.count; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const speed = 0.4 + Math.random() * 0.7;
      const angle = Math.random() * Math.PI * 2;
      const baseAlpha = 0.35 + Math.random() * 0.45;

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        speed,
        angle,
        radius: 1.8 + Math.random() * 2.2,
        alpha: baseAlpha,
        baseAlpha,
        phase: Math.random() * Math.PI * 2,
        hue: 190 + Math.random() * 30,
      });
    }
  }

  private animate(): void {
    this.animationId = null;

    if (!this.ctx || this.isMotionPaused || this.isDocumentHidden) return;

    this.animationId = requestAnimationFrame(() => this.animate());

    const width = this.width;
    const height = this.height;
    const now = performance.now();

    this.ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.angle += (Math.random() - 0.5) * 0.06;
      const targetVx = Math.cos(p.angle) * p.speed;
      const targetVy = Math.sin(p.angle) * p.speed;

      p.vx += (targetVx - p.vx) * 0.05;
      p.vy += (targetVy - p.vy) * 0.05;

      p.x += p.vx;
      p.y += p.vy;

      p.alpha = Math.min(0.9, Math.max(0.25, p.baseAlpha + Math.sin(now * 0.0025 + p.phase) * 0.2));

      if (p.x < -20) {
        p.x = width + 20;
        p.angle = Math.PI - p.angle;
      }
      if (p.x > width + 20) {
        p.x = -20;
        p.angle = Math.PI - p.angle;
      }
      if (p.y < -20) {
        p.y = height + 20;
        p.angle = -p.angle;
      }
      if (p.y > height + 20) {
        p.y = -20;
        p.angle = -p.angle;
      }

      const dx = p.x - this.mouse.x;
      const dy = p.y - this.mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = this.mouse.isDown ? 200 : 130;

      if (dist < maxDist) {
        const force = (1 - dist / maxDist) * (this.mouse.isDown ? 7.0 : 3.5);
        const angle = Math.atan2(dy, dx);

        p.vx += Math.cos(angle) * force * 0.18 + this.mouse.vx * 0.08;
        p.vy += Math.sin(angle) * force * 0.18 + this.mouse.vy * 0.08;
        p.angle = Math.atan2(p.vy, p.vx);
      }

      const gradRadius = p.radius * 2.8;
      if (this.particleSprites.length > 0) {
        const spriteIdx = Math.min(
          this.particleSprites.length - 1,
          Math.max(0, Math.floor(((p.hue - 190) / 30) * this.particleSprites.length)),
        );
        this.ctx.globalAlpha = p.alpha;
        this.ctx.drawImage(
          this.particleSprites[spriteIdx],
          p.x - gradRadius,
          p.y - gradRadius,
          gradRadius * 2,
          gradRadius * 2,
        );
        this.ctx.globalAlpha = 1;
      }

      this.ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, p.alpha * 1.2)})`;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * 0.5, 0, Math.PI * 2);
      this.ctx.fill();

      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const pdx = p.x - p2.x;
        const pdy = p.y - p2.y;
        const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

        if (pdist < 125) {
          const lineAlpha = (1 - pdist / 125) * 0.22;
          this.ctx.strokeStyle = `hsla(${(p.hue + p2.hue) / 2}, 100%, 60%, ${lineAlpha})`;
          this.ctx.lineWidth = 0.9;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    }

    this.mouse.vx = 0;
    this.mouse.vy = 0;
  }

  private readonly onPointerMove = (e: PointerEvent): void => {
    if (this.mouse.prevX !== -9999) {
      this.mouse.vx = e.clientX - this.mouse.prevX;
      this.mouse.vy = e.clientY - this.mouse.prevY;
    }
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    this.mouse.prevX = e.clientX;
    this.mouse.prevY = e.clientY;
  };

  private readonly onPointerDown = (e: PointerEvent): void => {
    this.mouse.isDown = true;
    this.onPointerMove(e);
  };

  private readonly onPointerUp = (): void => {
    this.mouse.isDown = false;
  };

  private readonly onResize = (): void => {
    const nextWidth = window.innerWidth;
    if (nextWidth === this.lastInnerWidth && Math.abs(window.innerHeight - this.height) < 120) {
      return;
    }
    this.lastInnerWidth = nextWidth;
    this.resizeCanvas();
    this.createParticles();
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

  private setupEvents(): void {
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
    window.addEventListener('pointerup', this.onPointerUp, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('portfolio:a11y-motion', this.onA11yMotion);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  private removeEvents(): void {
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('portfolio:a11y-motion', this.onA11yMotion);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}
