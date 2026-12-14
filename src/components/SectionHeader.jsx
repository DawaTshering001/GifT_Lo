import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blossom-300/25 bg-white/5 px-3.5 py-1 text-xs font-medium tracking-widest text-blossom-200 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-gradient-romantic sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-lavender-200/80 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
