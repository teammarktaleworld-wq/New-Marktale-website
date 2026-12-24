'use client';

import { useEffect, useRef } from 'react';
import { CHRISTMAS_THEME } from '@/lib/christmas';

interface Particle {
  sprite: HTMLCanvasElement;
  x: number;
  y: number;
  size: number;
  speed: number; // px per second
  sway: number;
  swaySpeed: number;
  phase: number;
  spin: number;
  alpha: number;
}

const SPRITE_SIZE = 64;
const STAR_RATIO = 0.28;

const random = (min: number, max: number) => min + Math.random() * (max - min);

function createSprite(draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = SPRITE_SIZE;
  canvas.height = SPRITE_SIZE;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.translate(SPRITE_SIZE / 2, SPRITE_SIZE / 2);
    draw(ctx);
  }
  return canvas;
}

// Icy blue rather than pure white, so flakes show on both the black and white sections.
function drawSnowflake(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = '#7fbdf0';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let arm = 0; arm < 6; arm++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -27);
    ctx.moveTo(-8, -24);
    ctx.lineTo(0, -16);
    ctx.lineTo(8, -24);
    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }
}

function drawSoftFlake(ctx: CanvasRenderingContext2D) {
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 28);
  gradient.addColorStop(0, '#a3d1f6');
  gradient.addColorStop(0.5, '#8fc6f3');
  gradient.addColorStop(1, 'rgba(143, 198, 243, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(-32, -32, 64, 64);
}

function drawStar(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? 25 : 11;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  ctx.closePath();
  ctx.fillStyle = '#fbbf24';
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.fill();
  ctx.stroke();
}

/** Slow snowflakes and gold stars drifting from the top of the screen. Never blocks clicks. */
export default function ChristmasSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const snowflake = createSprite(drawSnowflake);
    const softFlake = createSprite(drawSoftFlake);
    const star = createSprite(drawStar);

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let particles: Particle[] = [];

    const createParticle = (): Particle => {
      const isStar = Math.random() < STAR_RATIO;
      const isDetailed = Math.random() < 0.55;
      const size = isStar ? random(9, 17) : isDetailed ? random(10, 20) : random(5, 10);
      return {
        sprite: isStar ? star : isDetailed ? snowflake : softFlake,
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speed: 14 + size * random(1, 1.8),
        sway: random(8, 26),
        swaySpeed: random(0.3, 0.8),
        phase: random(0, Math.PI * 2),
        spin: random(-0.4, 0.4),
        alpha: random(0.6, 0.95),
      };
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const previousWidth = width;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Mobile address bars change only the height; keep the existing snow then.
      if (width !== previousWidth) {
        const count = Math.round(Math.min(130, Math.max(45, width / 11)));
        particles = Array.from({ length: count }, createParticle);
      }
    };

    const render = (time: number) => {
      const delta = Math.min((time - (lastTime || time)) / 1000, 0.05);
      lastTime = time;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speed * delta;
        if (p.y > height + p.size) {
          p.y = -p.size;
          p.x = Math.random() * width;
        }

        // Full strength near the top, melting away towards the bottom.
        const fade = Math.min(1, Math.max(0, (1 - p.y / height) / 0.6));
        const seconds = time / 1000;
        ctx.save();
        ctx.globalAlpha = p.alpha * fade;
        ctx.translate(p.x + Math.sin(seconds * p.swaySpeed + p.phase) * p.sway, p.y);
        ctx.rotate(p.phase + seconds * p.spin);
        ctx.drawImage(p.sprite, -p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      frame = requestAnimationFrame(render);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
      lastTime = 0;
      if (!reducedMotion.matches) frame = requestAnimationFrame(render);
    };

    resize();
    start();
    window.addEventListener('resize', resize);
    reducedMotion.addEventListener('change', start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      reducedMotion.removeEventListener('change', start);
    };
  }, []);

  if (!CHRISTMAS_THEME) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] h-full w-full pointer-events-none"
    />
  );
}
