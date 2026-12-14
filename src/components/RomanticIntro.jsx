import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, Heart, Sparkles } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';

function getTimeTogether(dateString) {
  const start = new Date(dateString).getTime();
  const now = Date.now();
  if (Number.isNaN(start)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isFuture: false };
  }
  const diff = Math.abs(now - start);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isFuture: start > now };
}

export default function RomanticIntro() {
  const { girlfriendName, yourName, anniversaryDate, intro } = loveConfig;
  const [elapsed, setElapsed] = useState(() => getTimeTogether(anniversaryDate));

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(getTimeTogether(anniversaryDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [anniversaryDate]);

  const timeUnits = [
    { label: 'Days', value: elapsed.days },
    { label: 'Hours', value: elapsed.hours },
    { label: 'Minutes', value: elapsed.minutes },
    { label: 'Seconds', value: elapsed.seconds },
  ];

  return (
    <section
      id="intro"
      className="relative z-10 mx-auto max-w-4xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-blossom-300/25 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest text-blossom-200 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>{intro.eyebrow}</span>
        </p>

        {/* Animated Name Typography */}
        <motion.h1
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="mt-5 font-serif text-5xl font-bold tracking-tight text-gradient-romantic sm:text-7xl"
        >
          {girlfriendName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.75 }}
          className="mx-auto mt-4 max-w-2xl font-serif text-xl italic text-blossom-200/95 sm:text-2xl"
        >
          “{intro.headline}”
        </motion.p>
      </motion.div>

      {/* Personalized Romantic Message Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.2, duration: 0.75 }}
        className="glass-panel relative mt-10 overflow-hidden rounded-3xl p-6 shadow-glow-purple sm:p-10"
      >
        {/* Decorative floating hearts in corners */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-5 top-5 text-blossom-400/25"
          aria-hidden="true"
        >
          <Heart className="h-10 w-10 fill-current" />
        </motion.div>

        <div className="space-y-4 text-base leading-relaxed text-lavender-200/95 sm:text-lg">
          {intro.messages.map((msg, idx) => (
            <p key={idx}>{msg}</p>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-end gap-2 font-script text-2xl text-blossom-300">
          <Heart className="h-4 w-4 fill-blossom-400 text-blossom-400" />
          <span>— {yourName}</span>
        </div>
      </motion.div>

      {/* Relationship Time Counter */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="mt-8 rounded-3xl border border-lavender-300/20 bg-cosmos-800/50 p-6 text-center backdrop-blur-md sm:p-8"
      >
        <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-blossom-200 uppercase">
          <CalendarHeart className="h-4 w-4 text-blossom-400" />
          <span>{intro.milestoneTitle}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {timeUnits.map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4"
            >
              <div className="font-serif text-3xl font-bold text-warmwhite sm:text-4xl">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-xs font-medium tracking-wider text-lavender-300 uppercase">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-lavender-300/75 sm:text-sm">
          {elapsed.isFuture
            ? 'Counting down to our next special date ✨'
            : intro.milestoneSubtitle}
        </p>
      </motion.div>
    </section>
  );
}
