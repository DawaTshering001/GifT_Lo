import { useEffect, useRef } from 'react';

/**
 * Full-screen dreamy cosmic starfield + gently floating translucent hearts.
 * Uses a single lightweight requestAnimationFrame canvas loop and respects
 * prefers-reduced-motion.
 */
export default function CosmicBackground({ intensity = 'normal' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const starCount = width < 640 ? 65 : 120;
    const heartCount = intensity === 'high' ? (width < 640 ? 16 : 26) : width < 640 ? 10 : 18;

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.7 + 0.4,
      alpha: Math.random() * 0.65 + 0.2,
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      tint:
        Math.random() > 0.72
          ? '#fbcfe8'
          : Math.random() > 0.45
            ? '#ddd6fe'
            : '#fff9fb',
    }));

    const hearts = Array.from({ length: heartCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 10 + 7,
      vy: -(Math.random() * 0.35 + 0.16),
      vx: (Math.random() - 0.5) * 0.2,
      wobblePhase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.22 + 0.08,
      color: Math.random() > 0.5 ? '#f472b6' : '#c4b5fd',
    }));

    const drawHeart = (x, y, size, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size / 24, size / 24);
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.bezierCurveTo(0, 0, -12, -4, -12, 4);
      ctx.bezierCurveTo(-12, 11, 0, 17, 0, 21);
      ctx.bezierCurveTo(0, 17, 12, 11, 12, 4);
      ctx.bezierCurveTo(12, -4, 0, 0, 0, 6);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.fill();
      ctx.restore();
    };

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const twinkle = reducedMotion
          ? s.alpha
          : s.alpha * (0.65 + 0.35 * Math.sin(tick * s.speed + s.phase));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.tint;
        ctx.globalAlpha = twinkle;
        ctx.fill();
      }

      // Draw floating translucent hearts
      for (let i = 0; i < hearts.length; i += 1) {
        const h = hearts[i];
        if (!reducedMotion) {
          h.y += h.vy;
          h.x += h.vx + Math.sin(tick * 0.015 + h.wobblePhase) * 0.18;
          if (h.y < -30) {
            h.y = height + 25;
            h.x = Math.random() * width;
          }
          if (h.x < -30) h.x = width + 25;
          if (h.x > width + 30) h.x = -25;
        }
        drawHeart(h.x, h.y, h.size, h.color, h.alpha);
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [intensity]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient nebula gradients */}
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-blossom-500/15 blur-[120px]" />
      <div className="absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-lavender-500/15 blur-[130px]" />
      <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-blossom-400/10 blur-[120px]" />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
