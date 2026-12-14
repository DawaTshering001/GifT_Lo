import { motion } from 'framer-motion';
import { Heart, Sparkles, Music2 } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';

export default function WelcomeScreen({ onOpen, onStartMusic }) {
  const { welcome, girlfriendName } = loveConfig;

  const handleOpenClick = () => {
    onOpen();
  };

  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.06,
        filter: 'blur(12px)',
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 py-12 text-center"
      aria-label="Welcome surprise"
    >
      {/* Orbiting romantic emblem */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-10 flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40"
      >
        {/* Outer rotating halo */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-dashed border-blossom-300/35"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-blossom-300 shadow-glow" />
        </motion.div>

        {/* Inner counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-4 rounded-full border border-lavender-300/30"
        >
          <Sparkles className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 text-amber-200" />
        </motion.div>

        {/* Pulsing glowing heart core */}
        <motion.div
          animate={{ scale: [1, 1.09, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blossom-400/30 via-lavender-400/25 to-cosmos-800/80 shadow-glow ring-1 ring-blossom-300/40 backdrop-blur-md"
        >
          <Heart className="h-9 w-9 fill-blossom-400 text-blossom-200 drop-shadow" />
        </motion.div>
      </motion.div>

      {/* Personalized badge */}
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-blossom-300/25 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wider text-blossom-200 uppercase backdrop-blur-md"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-200" />
        <span>For {girlfriendName}</span>
      </motion.div>

      {/* Main title */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.32, duration: 0.8 }}
        className="font-serif text-5xl font-semibold tracking-tight text-gradient-romantic sm:text-6xl md:text-7xl"
      >
        {welcome.title}
      </motion.h1>

      {/* Romantic subtitle */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.48, duration: 0.8 }}
        className="mt-5 max-w-md text-base leading-relaxed text-lavender-200/90 sm:text-lg"
      >
        {welcome.subtitle}
      </motion.p>

      {/* Primary CTA Button */}
      <motion.div
        initial={{ y: 22, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.8 }}
        className="mt-10 flex flex-col items-center gap-4"
      >
        <motion.button
          type="button"
          onClick={handleOpenClick}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-blossom-500 via-pink-400 to-lavender-500 px-8 py-4 text-base font-semibold text-white shadow-glow transition-shadow hover:shadow-[0_0_50px_rgba(244,114,182,0.55)]"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          <Heart className="h-5 w-5 fill-white/90 transition-transform duration-300 group-hover:scale-110" />
          <span>{welcome.buttonText}</span>
          <Sparkles className="h-4 w-4 text-amber-100 transition-transform duration-300 group-hover:rotate-12" />
        </motion.button>

        {/* Optional one-tap open WITH music */}
        <button
          type="button"
          onClick={() => {
            onStartMusic();
            handleOpenClick();
          }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-lavender-200/80 transition-colors hover:bg-white/5 hover:text-blossom-200"
        >
          <Music2 className="h-3.5 w-3.5 text-blossom-300" />
          <span>Open with romantic background melody</span>
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95, duration: 0.8 }}
        className="mt-8 text-xs text-lavender-300/60"
      >
        {welcome.hintText}
      </motion.p>
    </motion.section>
  );
}
