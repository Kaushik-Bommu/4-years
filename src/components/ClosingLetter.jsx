import React from 'react';
import { motion } from 'framer-motion';
import { SITE_COPY } from '../data/memories';

export function ClosingLetter() {
  const { closing } = SITE_COPY;

  return (
    <section className="relative z-20 mx-auto max-w-2xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="letter-paper relative rounded-[3px] border border-sepia-light/30 px-7 py-12 sm:px-14 sm:py-16 shadow-polaroid"
      >
        {/* Double-hairline vintage stationery frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-4 border border-sepia-light/22"
        />

        {/* Delicate blush wax seal perched at top */}
        <div
          aria-hidden="true"
          className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-blush-deep/40 bg-gradient-to-br from-[#D4ABA0] to-[#A97B6E] shadow-seal"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 1.5L9.4 6.6L14.5 8L9.4 9.4L8 14.5L6.6 9.4L1.5 8L6.6 6.6L8 1.5Z"
              fill="#FAF2EB"
              opacity="0.9"
            />
          </svg>
        </div>

        <div className="relative z-10 text-center">
          <p className="font-serif text-[11px] uppercase tracking-[0.28em] text-sepia">
            {closing.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-sepia-ink">
            {closing.date}
          </h2>
          <div className="mx-auto mt-4 h-[1px] w-16 bg-sepia-light/45" />
        </div>

        <div className="relative z-10 mt-9 text-left">
          <p className="font-hand text-2xl sm:text-3xl text-sepia-dark">
            {closing.salutation}
          </p>

          <div className="mt-5 space-y-5 font-serif text-[1.05rem] sm:text-[1.14rem] leading-[1.88] text-sepia-ink/90">
            {closing.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-10 pt-4">
            <p className="font-serif text-sm italic text-sepia">{closing.signOff}</p>
            <p className="mt-1.5 font-script text-2xl sm:text-3xl text-sepia-ink">
              {closing.signature}
            </p>
          </div>

          <p className="mt-8 border-t border-sepia-light/20 pt-5 text-center font-hand text-xl text-blush-deep">
            {closing.postscript}
          </p>
        </div>
      </motion.div>

      <footer className="mt-14 text-center">
        <p className="font-serif text-[11px] uppercase tracking-[0.28em] text-sepia/75">
          Two Countries &nbsp;·&nbsp; One Story &nbsp;·&nbsp; India &amp; Georgia
        </p>
      </footer>
    </section>
  );
}
