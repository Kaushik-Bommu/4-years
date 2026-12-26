import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function MemoryModal({ memory, onClose, onNavigate, currentIndex, total }) {
  useEffect(() => {
    if (!memory) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [memory, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          key="memory-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6 md:p-10"
          style={{
            backgroundColor: 'rgba(38, 29, 22, 0.62)',
            backdropFilter: 'blur(9px)',
            WebkitBackdropFilter: 'blur(9px)',
          }}
          role="dialog"
          aria-modal="true"
          aria-label={memory.title}
        >
          {/* Top-right subtle close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph and letter"
            className="fixed right-4 top-4 sm:right-6 sm:top-6 z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-sepia-ink/55 text-ivory/90 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-sepia-ink/80 focus:outline-none focus:ring-2 focus:ring-blush-soft"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Subtle keyboard/counter indicator */}
          <div className="fixed bottom-4 left-1/2 z-[60] hidden -translate-x-1/2 items-center gap-4 rounded-full border border-ivory/15 bg-sepia-ink/45 px-4 py-1.5 text-[11px] font-serif tracking-[0.2em] uppercase text-ivory/80 backdrop-blur-md sm:flex">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(-1);
              }}
              aria-label="Previous memory"
              className="rounded-full p-0.5 text-ivory/75 transition hover:text-ivory"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span>
              {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(1);
              }}
              aria-label="Next memory"
              className="rounded-full p-0.5 text-ivory/75 transition hover:text-ivory"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <span className="ml-1 border-l border-ivory/20 pl-3 text-[10px] tracking-[0.16em] text-ivory/60">
              ESC to close
            </span>
          </div>

          {/* Main expanded polaroid + handwritten letter composition */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="perspective-scene relative my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-9 lg:gap-11 pb-12 sm:pb-10"
          >
            {/* LEFT: Expanded Polaroid Photograph with 3D Flip + Shared Layout */}
            <motion.div
              key={`expanded-card-${memory.id}`}
              className="md:col-span-6 flex justify-center"
              initial={{ rotateY: -95, y: 18, scale: 0.88, opacity: 0.65 }}
              animate={{ rotateY: 0, y: 0, scale: 1, opacity: 1 }}
              exit={{ rotateY: 16, scale: 0.92, opacity: 0 }}
              transition={{
                rotateY: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.35 },
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div
                layoutId={`polaroid-shell-${memory.id}`}
                className="relative w-full max-w-[495px] rounded-[4px] bg-[#FCF9F4] p-4 pb-6 sm:p-5 sm:pb-8 shadow-letter"
              >
                {/* Delicate antique corner border */}
                <div className="pointer-events-none absolute inset-[2px] rounded-[3px] border border-sepia-light/20" />

                <motion.div
                  layoutId={`polaroid-image-${memory.id}`}
                  className={`relative w-full overflow-hidden bg-linen ${
                    memory.orientation === 'portrait'
                      ? 'aspect-[3/4] max-h-[60vh]'
                      : memory.orientation === 'square'
                      ? 'aspect-square max-h-[56vh]'
                      : 'aspect-[4/3] max-h-[56vh]'
                  }`}
                >
                  <img
                    src={memory.image}
                    alt={memory.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sepia-ink/10 via-transparent to-ivory/10"
                  />
                </motion.div>

                <div className="mt-4 flex items-end justify-between gap-4 px-1">
                  <div>
                    <p className="font-serif text-[11px] uppercase tracking-[0.2em] text-sepia/80">
                      {memory.date} &nbsp;·&nbsp; {memory.location}
                    </p>
                    <p className="mt-1 font-hand text-2xl leading-tight text-sepia-ink">
                      {memory.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT: Personal Handwritten Paper Letter */}
            <motion.article
              key={`letter-${memory.id}`}
              initial={{ opacity: 0, x: 26, y: 12, rotate: 1.5 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: -0.35 }}
              exit={{ opacity: 0, x: 18, y: 8 }}
              transition={{ delay: 0.22, duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-6 letter-paper relative max-h-[82vh] md:max-h-[86vh] overflow-y-auto letter-scroll rounded-[3px] border border-sepia-light/30 p-6 sm:p-8 lg:p-9 shadow-letter"
            >
              {/* Soft inner stationery double-border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 sm:inset-3 border border-sepia-light/20"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sepia-light/25 pb-2.5">
                  <span className="font-serif text-[11px] uppercase tracking-[0.26em] text-sepia">
                    {memory.date}
                  </span>
                  <span className="font-serif text-xs italic text-blush-deep">
                    {memory.location}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl sm:text-[2rem] font-normal leading-tight text-sepia-ink">
                  {memory.title}
                </h2>

                <p className="mt-4 font-hand text-2xl text-sepia-dark">
                  {memory.letter.greeting}
                </p>

                <div className="mt-2.5 space-y-3 font-serif text-[1rem] sm:text-[1.06rem] leading-[1.72] text-sepia-ink/90">
                  {memory.letter.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Delicate blush divider & handwritten signature */}
                <div className="mt-6 flex items-end justify-between gap-4 border-t border-sepia-light/20 pt-4">
                  <div>
                    <p className="font-serif text-sm italic text-sepia">
                      {memory.letter.closing}
                    </p>
                    <p className="mt-1 font-script text-2xl sm:text-3xl text-sepia-ink">
                      {memory.letter.signature}
                    </p>
                  </div>

                  {/* Minimalist muted blush wax seal */}
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blush-deep/35 bg-gradient-to-br from-[#CFA69A] to-[#A97B6E] shadow-seal"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 1.5L9.4 6.6L14.5 8L9.4 9.4L8 14.5L6.6 9.4L1.5 8L6.6 6.6L8 1.5Z"
                        fill="#FAF2EB"
                        opacity="0.88"
                      />
                    </svg>
                  </div>
                </div>

                {/* Mobile Prev / Next controls */}
                <div className="mt-7 flex items-center justify-between border-t border-sepia-light/20 pt-4 sm:hidden">
                  <button
                    type="button"
                    onClick={() => onNavigate(-1)}
                    className="inline-flex items-center gap-1.5 font-serif text-xs uppercase tracking-[0.18em] text-sepia-dark"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <span className="font-serif text-[11px] tracking-[0.16em] text-sepia">
                    {currentIndex + 1} / {total}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(1)}
                    className="inline-flex items-center gap-1.5 font-serif text-xs uppercase tracking-[0.18em] text-sepia-dark"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
