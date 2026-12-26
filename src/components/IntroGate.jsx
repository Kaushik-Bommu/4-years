import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_COPY } from '../data/memories';

export function IntroGate({ onEnter }) {
  return (
    <motion.div
      key="intro-gate"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory px-6 text-center"
    >
      {/* Subtle vintage paper texture and warm corner blooms */}
      <div className="paper-grain absolute inset-0" />
      <div className="paper-noise absolute inset-0 mix-blend-multiply opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-sepia-light/25"
      >
        <div className="absolute inset-1.5 border border-sepia-light/15" />
      </div>

      {/* Tiny faint dotted horizon hinting at the two countries */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 360 40"
        className="relative mb-10 w-64 sm:w-80 text-sepia-light/50"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1.1 }}
      >
        <circle cx="18" cy="28" r="2.6" fill="#8C745D" opacity="0.65" />
        <path
          d="M 24 27 Q 180 -6 336 27"
          fill="none"
          stroke="#B89763"
          strokeWidth="1"
          strokeDasharray="3 5"
          className="arc-dash"
        />
        <circle cx="342" cy="28" r="2.6" fill="#8C745D" opacity="0.65" />
        <path
          d="M180 6.5 L181.6 10.4 L185.5 12 L181.6 13.6 L180 17.5 L178.4 13.6 L174.5 12 L178.4 10.4 Z"
          fill="#D4B47C"
          className="star-pulse"
        />
      </motion.svg>

      <div className="relative z-10 max-w-lg">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 font-hand text-3xl sm:text-4xl text-blush-deep"
        >
          India &nbsp;·&nbsp; Georgia
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl font-normal tracking-tight text-sepia-ink"
        >
          {SITE_COPY.intro.greeting}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-md font-serif text-lg sm:text-xl italic leading-relaxed text-sepia-dark/85"
        >
          {SITE_COPY.intro.line}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.96, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-11"
        >
          <button
            type="button"
            onClick={onEnter}
            className="group relative inline-flex items-center gap-3 rounded-full border border-sepia/35 bg-parchment/90 px-8 py-3.5 font-display text-lg tracking-wide text-sepia-ink shadow-polaroid transition-all duration-500 hover:-translate-y-0.5 hover:border-blush-deep/60 hover:bg-ivory hover:shadow-polaroid-hover focus:outline-none focus:ring-2 focus:ring-blush-muted"
          >
            <span>{SITE_COPY.intro.cta}</span>
            <ArrowRight className="h-4 w-4 text-sepia transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 1.3, duration: 1.0 }}
          className="mt-10 font-serif text-xs uppercase tracking-[0.28em] text-sepia"
        >
          Two Countries &nbsp;·&nbsp; One Story
        </motion.p>
      </div>
    </motion.div>
  );
}
