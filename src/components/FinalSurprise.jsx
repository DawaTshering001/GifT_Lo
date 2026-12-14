import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';

function CelebrationCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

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

    const palette = ['#f472b6', '#fbcfe8', '#c4b5fd', '#fde68a', '#fff9fb'];

    const particles = Array.from({ length: 85 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.5 + 2.2;
      return {
        x: width / 2,
        y: height * 0.55,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: Math.random() * 8 + 5,
        color: palette[Math.floor(Math.random() * palette.length)],
        isHeart: Math.random() > 0.38,
        alpha: 1,
        gravity: 0.085,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.12,
      };
    });

    const drawMiniHeart = (x, y, size, rot, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(size / 20, size / 20);
      ctx.beginPath();
      ctx.moveTo(0, 5);
      ctx.bezierCurveTo(0, 0, -10, -4, -10, 4);
      ctx.bezierCurveTo(-10, 10, 0, 15, 0, 18);
      ctx.bezierCurveTo(0, 15, 10, 10, 10, 4);
      ctx.bezierCurveTo(10, -4, 0, 0, 0, 5);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rotation += p.spin;
        p.alpha -= 0.007;

        if (p.alpha > 0.02) {
          alive = true;
          if (p.isHeart) {
            drawMiniHeart(p.x, p.y, p.size, p.rotation, p.color, p.alpha);
          } else {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.38, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      if (alive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}

export default function FinalSurprise({ onReplayFromStart }) {
  const { finalSurprise, girlfriendName, yourName } = loveConfig;
  const [chosenOption, setChosenOption] = useState(null);
  const [burstKey, setBurstKey] = useState(0);

  const handleChoose = (option) => {
    setChosenOption(option);
    setBurstKey((prev) => prev + 1);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="surprise"
      className="relative z-10 mx-auto max-w-4xl px-4 pt-16 pb-28 sm:px-6 sm:pt-24 sm:pb-36"
    >
      <CelebrationCanvas key={burstKey} active={burstKey > 0} />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="glass-panel-strong relative overflow-hidden rounded-[2rem] p-7 text-center shadow-glow sm:p-14"
      >
        {/* Glowing layered pulsing heart centerpiece */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.08, 0.35] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-blossom-400/30 blur-xl"
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blossom-500 to-lavender-500 shadow-glow"
          >
            <Heart className="h-10 w-10 fill-warmwhite text-warmwhite" />
          </motion.div>
        </div>

        <p className="inline-flex items-center gap-2 rounded-full border border-blossom-300/25 bg-white/5 px-4 py-1 text-xs font-semibold tracking-widest text-blossom-200 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>{finalSurprise.eyebrow}</span>
        </p>

        <h2 className="mt-4 font-serif text-4xl font-bold text-gradient-romantic sm:text-5xl">
          {finalSurprise.headline}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-lavender-200/95 sm:text-lg">
          {finalSurprise.message}
        </p>

        <AnimatePresence mode="wait">
          {!chosenOption ? (
            <motion.div
              key="final-question"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-10 rounded-3xl border border-blossom-300/25 bg-white/5 p-6 sm:p-8"
            >
              <p className="font-serif text-2xl font-semibold text-warmwhite sm:text-3xl">
                {finalSurprise.question}
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                {finalSurprise.options.map((opt) => (
                  <motion.button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChoose(opt)}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full rounded-full px-7 py-3.5 text-sm font-semibold transition-all sm:w-auto sm:text-base ${
                      opt.primary
                        ? 'bg-gradient-to-r from-blossom-500 via-pink-400 to-lavender-500 text-white shadow-glow'
                        : 'border border-blossom-300/40 bg-white/10 text-blossom-100 hover:bg-white/20'
                    }`}
                  >
                    {opt.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="final-celebration"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="mt-10 rounded-3xl border border-blossom-300/45 bg-gradient-to-br from-blossom-500/20 via-lavender-500/15 to-cosmos-800/70 p-6 shadow-glow sm:p-8"
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                <span>She said: {chosenOption.label}</span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-warmwhite sm:text-4xl">
                {finalSurprise.celebrationTitle}
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-lavender-100">
                {finalSurprise.celebrationMessage}
              </p>

              <p className="mt-5 font-script text-2xl text-blossom-300">
                With all my love — {yourName} & {girlfriendName} ❤️
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setBurstKey((prev) => prev + 1)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blossom-500 to-lavender-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Replay Hearts</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-lavender-100 transition-colors hover:bg-white/15"
                >
                  <ArrowUp className="h-4 w-4" />
                  <span>Back to Top</span>
                </button>

                <button
                  type="button"
                  onClick={onReplayFromStart}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-lavender-100 transition-colors hover:bg-white/15"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Replay Surprise</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
