'use client';

import { useEffect, useRef } from 'react';
import { NEW_YEAR_THEME } from '@/lib/newYear';

const COLOURS = ['#ffe42d', '#0287e7', '#ffe42d', '#0287e7', '#7cc3f6'];
const SHAPES = ['quarter', 'half', 'dot', 'ribbon'] as const;

interface Piece {
  shape: (typeof SHAPES)[number];
  colour: string;
  x: number;
  y: number;
  size: number;
  speed: number; // px per second
  sway: number;
  swaySpeed: number;
  phase: number;
  spin: number;
  flip: number;
}

interface Firework {
  x: number;
  y: number;
  radius: number;
  rays: number;
  turn: number;
  colours: [string, string];
  born: number; // seconds
}

const FIREWORK_LIFE = 1.7;

const random = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

/** The same circles, halves and quarters the brand patterns are cut from. */
function drawPiece(ctx: CanvasRenderingContext2D, { shape, size }: Piece) {
  const r = size / 2;
  ctx.beginPath();
  if (shape === 'quarter') {
    ctx.moveTo(-r, r);
    ctx.arc(-r, r, size, -Math.PI / 2, 0);
  } else if (shape === 'half') {
    ctx.arc(0, 0, r, 0, Math.PI);
  } else if (shape === 'dot') {
    ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2);
  } else {
    ctx.rect(-r * 0.35, -r * 1.1, r * 0.7, r * 2.2);
  }
  ctx.fill();
}

function drawFirework(ctx: CanvasRenderingContext2D, f: Firework, age: number) {
  const t = age / FIREWORK_LIFE;
  const reach = f.radius * (1 - (1 - t) ** 3);
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.turn);
  ctx.globalAlpha = Math.min(1, (1 - t) * 1.8);
  ctx.lineCap = 'round';
  ctx.lineWidth = 3;
  for (let i = 0; i < f.rays; i++) {
    const long = i % 2 === 0;
    const end = long ? reach : reach * 0.68;
    const colour = f.colours[long ? 0 : 1];
    ctx.rotate((Math.PI * 2) / f.rays);
    ctx.strokeStyle = colour;
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(0, -end * (0.35 + t * 0.5));
    ctx.lineTo(0, -end);
    ctx.stroke();
    if (long) {
      ctx.beginPath();
      ctx.arc(0, -end - 9, 3.5 * (1 - t * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Brand-shaped confetti, with fireworks over the first screen of a page. Never blocks clicks. */
export default function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let nextFirework = 0;
    let strength = 1;
    let pieces: Piece[] = [];
    let fireworks: Firework[] = [];

    const createPiece = (): Piece => ({
      shape: pick(SHAPES),
      colour: pick(COLOURS),
      x: Math.random() * width,
      y: Math.random() * height,
      size: random(8, 15),
      speed: random(26, 58),
      sway: random(10, 32),
      swaySpeed: random(0.4, 1),
      phase: random(0, Math.PI * 2),
      spin: random(-0.9, 0.9),
      flip: random(1.2, 2.8),
    });

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const previousWidth = width;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Mobile address bars change only the height; keep the existing confetti then.
      if (width !== previousWidth) {
        const count = Math.round(Math.min(90, Math.max(30, width / 15)));
        pieces = Array.from({ length: count }, createPiece);
      }
    };

    const render = (time: number) => {
      const delta = Math.min((time - (lastTime || time)) / 1000, 0.05);
      const seconds = time / 1000;
      const onFirstScreen = window.scrollY < height * 0.6;
      lastTime = time;
      ctx.clearRect(0, 0, width, height);

      // The party is at the top. Further down it thins out, so it stays out of the way of reading.
      strength += ((onFirstScreen ? 1 : 0.4) - strength) * Math.min(1, delta * 3);

      for (const p of pieces) {
        p.y += p.speed * delta;
        if (p.y > height + p.size) {
          p.y = -p.size;
          p.x = Math.random() * width;
        }
        const fade = Math.min(1, Math.max(0, (1 - p.y / height) / 0.6));
        ctx.save();
        ctx.globalAlpha = 0.9 * fade * strength;
        ctx.fillStyle = p.colour;
        ctx.translate(p.x + Math.sin(seconds * p.swaySpeed + p.phase) * p.sway, p.y);
        ctx.rotate(p.phase + seconds * p.spin);
        ctx.scale(1, Math.cos(seconds * p.flip + p.phase)); // paper turning over as it falls
        drawPiece(ctx, p);
        ctx.restore();
      }

      if (!nextFirework) nextFirework = seconds + 1.2;
      if (seconds > nextFirework) {
        nextFirework = seconds + random(1.8, 3.4);
        if (onFirstScreen) {
          const colours: [string, string] = Math.random() < 0.5 ? ['#ffe42d', '#0287e7'] : ['#0287e7', '#ffe42d'];
          fireworks.push({
            x: random(0.08, 0.92) * width,
            y: random(0.2, 0.5) * height,
            radius: random(0.7, 1.15) * Math.min(130, width * 0.2),
            rays: pick([14, 16, 20]),
            turn: random(0, Math.PI),
            colours,
            born: seconds,
          });
        }
      }
      fireworks = fireworks.filter((f) => seconds - f.born < FIREWORK_LIFE);
      for (const f of fireworks) drawFirework(ctx, f, seconds - f.born);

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

  if (!NEW_YEAR_THEME) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] h-full w-full" />;
}
