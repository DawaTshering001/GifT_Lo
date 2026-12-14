import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, RotateCcw, Sparkles } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';
import SectionHeader from './SectionHeader';

export default function LoveLetter() {
  const { loveLetterSection, loveLetter } = loveConfig;
  const [isOpen, setIsOpen] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const fullText = useMemo(() => {
    return [
      loveLetter.salutation,
      '',
      ...loveLetter.paragraphs,
      '',
      loveLetter.closing,
      loveLetter.signature,
    ].join('\n');
  }, [loveLetter]);

  useEffect(() => {
    if (!isOpen || showAll) return undefined;
    if (charCount >= fullText.length) return undefined;

    const timer = window.setTimeout(() => {
      setCharCount((prev) => prev + 1);
    }, 24);

    return () => window.clearTimeout(timer);
  }, [isOpen, showAll, charCount, fullText.length]);

  const visibleText = showAll ? fullText : fullText.slice(0, charCount);
  const isTypingDone = showAll || charCount >= fullText.length;

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
      setCharCount(0);
      setShowAll(false);
    }
  };

  const handleReplay = () => {
    setCharCount(0);
    setShowAll(false);
  };

  return (
    <section
      id="letter"
      className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        eyebrow={loveLetterSection.eyebrow}
        title={loveLetterSection.title}
        subtitle={loveLetterSection.subtitle}
      />

      <div className="mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                aria-label="Open love letter envelope"
                className="group relative w-full max-w-md cursor-pointer rounded-3xl border border-blossom-300/30 bg-gradient-to-br from-cosmos-800 via-cosmos-900 to-cosmos-950 p-8 shadow-glow-purple transition-all duration-300 hover:-translate-y-1 hover:border-blossom-300/60 hover:shadow-glow sm:p-12"
              >
                {/* Envelope flap lines */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-6 flex h-36 w-full max-w-xs items-center justify-center rounded-2xl border border-blossom-200/25 bg-gradient-to-b from-blossom-400/15 to-lavender-500/10 relative overflow-hidden"
                >
                  <svg
                    viewBox="0 0 320 180"
                    className="h-full w-full opacity-50"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,0 L160,105 L320,0"
                      fill="none"
                      stroke="#fbcfe8"
                      strokeWidth="2"
                    />
                    <path
                      d="M0,180 L120,85 M320,180 L200,85"
                      fill="none"
                      stroke="#c4b5fd"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Wax Seal */}
                  <motion.div
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-700 shadow-glow ring-4 ring-blossom-300/30"
                  >
                    <Heart className="h-7 w-7 fill-warmwhite text-warmwhite" />
                  </motion.div>
                </div>

                <div className="space-y-2 text-center">
                  <p className="font-serif text-2xl font-semibold text-warmwhite">
                    Tap to Break the Seal
                  </p>
                  <p className="text-sm text-lavender-200/80">
                    For {loveConfig.girlfriendName} — Handle with love 💌
                  </p>
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="paper-texture relative overflow-hidden rounded-3xl border border-blossom-300/40 p-7 text-cosmos-900 shadow-2xl sm:p-12"
            >
              {/* Top seal header */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-blossom-300/35 pb-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-blossom-500 uppercase">
                  <MailOpen className="h-4 w-4" />
                  <span>Opened Just For You</span>
                </div>

                <div className="flex items-center gap-2">
                  {!isTypingDone && (
                    <button
                      type="button"
                      onClick={() => setShowAll(true)}
                      className="rounded-full border border-blossom-400/40 bg-blossom-100 px-3 py-1 text-xs font-semibold text-cosmos-800 transition-colors hover:bg-blossom-200"
                    >
                      Show Full Letter
                    </button>
                  )}
                  {isTypingDone && (
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1 rounded-full border border-blossom-400/40 bg-blossom-100 px-3 py-1 text-xs font-semibold text-cosmos-800 transition-colors hover:bg-blossom-200"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Replay Typing</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Typed letter body */}
              <div className="min-h-[260px] whitespace-pre-line font-serif text-lg leading-relaxed text-cosmos-900 sm:text-xl sm:leading-loose">
                {visibleText}
                {!isTypingDone && (
                  <span
                    className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-blossom-500 align-middle"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-blossom-300/30 pt-4 text-xs text-cosmos-700/75">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-blossom-500" />
                  Written from the heart
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="font-semibold text-blossom-500 hover:underline"
                >
                  Fold Envelope
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
