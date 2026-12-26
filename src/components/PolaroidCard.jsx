import React from 'react';
import { motion } from 'framer-motion';

const ASPECT_CLASSES = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

const SIZE_CLASSES = {
  md: 'w-full max-w-[270px] sm:max-w-[295px]',
  lg: 'w-full max-w-[300px] sm:max-w-[340px]',
};

export function PolaroidCard({ memory, index, isSelected, onSelect }) {
  const aspectClass = ASPECT_CLASSES[memory.orientation] || 'aspect-[4/3]';
  const sizeClass = SIZE_CLASSES[memory.size] || SIZE_CLASSES.md;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotate: memory.rotation * 1.4 }}
      whileInView={{ opacity: 1, y: 0, rotate: memory.rotation }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.85,
        delay: Math.min((index % 3) * 0.12, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative mx-auto ${sizeClass} ${isSelected ? 'opacity-0 pointer-events-none' : ''}`}
    >
      {/* Delicate decorative washi tape accent */}
      {memory.tape !== 'none' && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-3 z-20 h-6 w-20 rounded-[1px] ${
            memory.tape === 'blush' ? 'washi-tape-blush' : 'washi-tape'
          } ${
            memory.tape === 'left'
              ? 'left-4 -rotate-6'
              : memory.tape === 'right'
              ? 'right-4 rotate-6'
              : 'left-1/2 -translate-x-1/2 -rotate-1'
          }`}
        />
      )}

      {isSelected ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none opacity-0 rounded-[3px] p-3 pb-5 sm:p-3.5 sm:pb-6`}
        >
          <div className={aspectClass} />
          <div className="mt-3.5 h-12" />
        </div>
      ) : (
        <motion.button
          type="button"
          layoutId={`polaroid-shell-${memory.id}`}
          onClick={() => onSelect(memory)}
          whileHover={{
            y: -8,
            scale: 1.03,
            rotate: memory.rotation * 0.28,
            transition: { type: 'spring', stiffness: 280, damping: 22 },
          }}
          whileTap={{ scale: 0.98 }}
          aria-label={`Open memory: ${memory.title}`}
          className="group relative block w-full cursor-pointer rounded-[3px] bg-[#FCF9F4] p-3 pb-5 sm:p-3.5 sm:pb-6 text-left shadow-polaroid transition-shadow duration-500 hover:shadow-polaroid-hover focus:outline-none focus:ring-2 focus:ring-blush-deep/50"
        >
          {/* Inner paper sheen border */}
          <div className="pointer-events-none absolute inset-[1px] rounded-[2px] border border-sepia-light/20" />

          {/* Photograph frame */}
          <motion.div
            layoutId={`polaroid-image-${memory.id}`}
            className={`relative w-full overflow-hidden bg-linen ${aspectClass}`}
          >
            <img
              src={memory.image}
              alt={memory.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            {/* Subtle warm analog film veil */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sepia-ink/12 via-transparent to-ivory/10 opacity-80 transition-opacity duration-500 group-hover:opacity-40"
            />
            {/* Soft hover hint */}
            <div className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-full bg-ivory/85 px-2.5 py-0.5 font-serif text-[10px] italic tracking-wide text-sepia-dark opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              Open letter
            </div>
          </motion.div>

          {/* Handwritten caption + date */}
          <div className="mt-3.5 px-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-serif text-[10px] uppercase tracking-[0.18em] text-sepia/80">
                {memory.date}
              </span>
              <span className="font-serif text-[10px] italic text-blush-deep">
                {memory.location}
              </span>
            </div>
            <p className="mt-1 font-hand text-[1.28rem] leading-[1.18] text-sepia-ink">
              {memory.caption}
            </p>
          </div>
        </motion.button>
      )}
    </motion.div>
  );
}
