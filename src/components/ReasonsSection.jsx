import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, Sparkles } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';
import SectionHeader from './SectionHeader';

export default function ReasonsSection() {
  const { reasons } = loveConfig;
  const [revealedIndexes, setRevealedIndexes] = useState(() => new Set([0]));

  const toggleReason = (idx) => {
    setRevealedIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const revealAll = () => {
    setRevealedIndexes(new Set(reasons.items.map((_, idx) => idx)));
  };

  const allRevealed = revealedIndexes.size === reasons.items.length;

  return (
    <section
      id="reasons"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        eyebrow={reasons.eyebrow}
        title={reasons.title}
        subtitle={reasons.subtitle}
      />

      {/* Progress & Reveal All Control */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-lavender-200">
          {revealedIndexes.size} of {reasons.items.length} reasons opened
        </span>

        {!allRevealed && (
          <button
            type="button"
            onClick={revealAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-blossom-300/35 bg-blossom-500/15 px-4 py-1.5 text-xs font-semibold text-blossom-200 transition-colors hover:bg-blossom-500/25"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Reveal All</span>
          </button>
        )}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.items.map((item, idx) => {
          const isRevealed = revealedIndexes.has(idx);
          return (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => toggleReason(idx)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.55 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              aria-expanded={isRevealed}
              className={`group relative flex min-h-[210px] flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-300 ${
                isRevealed
                  ? 'glass-panel border-blossom-300/40 shadow-glow'
                  : 'border-white/15 bg-cosmos-800/45 hover:border-blossom-300/35 hover:bg-cosmos-800/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blossom-400/25 to-lavender-400/25 text-xs font-bold text-blossom-200 ring-1 ring-blossom-300/30">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <Heart
                  className={`h-5 w-5 transition-all duration-300 ${
                    isRevealed
                      ? 'scale-110 fill-blossom-400 text-blossom-400'
                      : 'text-lavender-300/50 group-hover:text-blossom-300'
                  }`}
                />
              </div>

              {isRevealed ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-5"
                >
                  <h3 className="font-serif text-2xl font-semibold text-warmwhite">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-lavender-200/90">
                    {item.text}
                  </p>
                </motion.div>
              ) : (
                <div className="my-auto py-6 text-center">
                  <Sparkles className="mx-auto mb-2 h-6 w-6 text-amber-200/80 transition-transform duration-300 group-hover:rotate-12" />
                  <p className="font-serif text-xl font-medium text-blossom-200">
                    Tap to reveal reason #{idx + 1}
                  </p>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
