import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  RotateCw,
  X,
  Heart,
} from 'lucide-react';
import { loveConfig } from '../config/loveConfig';
import SectionHeader from './SectionHeader';

const TILT_CLASSES = [
  '-rotate-2 hover:rotate-0',
  'rotate-2 hover:rotate-0',
  '-rotate-1 hover:rotate-0',
  'rotate-1 hover:rotate-0',
  '-rotate-2 hover:rotate-0',
  'rotate-2 hover:rotate-0',
];

export default function MemoriesGallery() {
  const { memoriesSection, memories } = loveConfig;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const selectedMemory =
    selectedIndex !== null ? memories[selectedIndex] : null;

  const openModal = (idx) => {
    setSelectedIndex(idx);
    setIsFlipped(false);
  };

  const closeModal = () => {
    setSelectedIndex(null);
    setIsFlipped(false);
  };

  const showPrev = () => {
    setIsFlipped(false);
    setSelectedIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const showNext = () => {
    setIsFlipped(false);
    setSelectedIndex((prev) => (prev + 1) % memories.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  return (
    <section
      id="memories"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        eyebrow={memoriesSection.eyebrow}
        title={memoriesSection.title}
        subtitle={memoriesSection.subtitle}
      />

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {memories.map((memory, idx) => (
          <motion.button
            key={memory.id}
            type="button"
            onClick={() => openModal(idx)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: idx * 0.08, duration: 0.65 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`Open memory: ${memory.caption}`}
            className={`group relative mx-auto w-full max-w-sm rounded-sm bg-warmwhite p-3.5 pb-6 text-left text-cosmos-900 shadow-polaroid transition-transform duration-300 ${
              TILT_CLASSES[idx % TILT_CLASSES.length]
            }`}
          >
            {/* Washi tape accent */}
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-blossom-300/60 backdrop-blur-sm"
            />

            {/* Photo frame */}
            <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-cosmos-900/10">
              <img
                src={memory.image}
                alt={memory.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {memory.isSamplePlaceholder && (
                <span className="absolute left-2.5 top-2.5 rounded-full bg-cosmos-950/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-blossom-200 uppercase backdrop-blur-sm">
                  Sample Photo
                </span>
              )}
              <span className="absolute bottom-2.5 right-2.5 rounded-full bg-cosmos-950/70 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Tap to open
              </span>
            </div>

            {/* Handwritten caption & date */}
            <div className="mt-4 px-1">
              <p className="font-script text-2xl font-semibold leading-snug text-cosmos-900">
                {memory.caption}
              </p>
              <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-cosmos-700/80">
                <span>{memory.date}</span>
                {memory.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-blossom-500" />
                    {memory.location}
                  </span>
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal with Flip-Over Secret Note */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cosmos-950/85 p-4 backdrop-blur-md"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={selectedMemory.caption}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close memory modal"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-cosmos-900/80 text-white transition-colors hover:bg-blossom-500"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Polaroid card inside modal */}
              <div className="rounded-md bg-warmwhite p-4 pb-6 text-cosmos-900 shadow-2xl">
                {!isFlipped ? (
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-cosmos-900/10">
                      <img
                        src={selectedMemory.image}
                        alt={selectedMemory.caption}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-4">
                      <p className="font-script text-2xl font-bold text-cosmos-900 sm:text-3xl">
                        {selectedMemory.caption}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-xs font-medium text-cosmos-700/80">
                        <span>{selectedMemory.date}</span>
                        {selectedMemory.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-blossom-500" />
                            {selectedMemory.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center rounded-sm border border-blossom-300/40 bg-blossom-100/70 p-6 text-center">
                    <Heart className="mb-4 h-8 w-8 fill-blossom-400 text-blossom-400" />
                    <p className="font-serif text-lg italic leading-relaxed text-cosmos-900 sm:text-xl">
                      “{selectedMemory.note}”
                    </p>
                    <p className="mt-5 text-xs font-semibold tracking-wider text-blossom-500 uppercase">
                      {selectedMemory.date}
                    </p>
                  </div>
                )}

                {/* Modal Controls */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-cosmos-900/10 pt-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous memory"
                    className="inline-flex h-10 items-center gap-1 rounded-full border border-cosmos-900/15 px-3 text-xs font-semibold text-cosmos-800 transition-colors hover:bg-blossom-100"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsFlipped((prev) => !prev)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-blossom-500 to-lavender-500 px-4 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-105"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>{isFlipped ? 'View Photo' : 'Read Secret Note'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next memory"
                    className="inline-flex h-10 items-center gap-1 rounded-full border border-cosmos-900/15 px-3 text-xs font-semibold text-cosmos-800 transition-colors hover:bg-blossom-100"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
