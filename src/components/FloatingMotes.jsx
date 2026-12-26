import React from 'react';
import { motion } from 'framer-motion';

// Minimal warm light motes and delicate tiny four-point stars
const MOTES = [
  { id: 1, x: '9%', y: '18%', size: 4, delay: 0, duration: 11, type: 'dot' },
  { id: 2, x: '22%', y: '74%', size: 10, delay: 1.4, duration: 14, type: 'star' },
  { id: 3, x: '37%', y: '29%', size: 3.5, delay: 2.2, duration: 13, type: 'dot' },
  { id: 4, x: '51%', y: '14%', size: 11, delay: 0.7, duration: 15, type: 'star' },
  { id: 5, x: '68%', y: '62%', size: 4, delay: 3.1, duration: 12, type: 'dot' },
  { id: 6, x: '84%', y: '24%', size: 9, delay: 1.9, duration: 16, type: 'star' },
  { id: 7, x: '91%', y: '78%', size: 3.5, delay: 0.4, duration: 12.5, type: 'dot' },
  { id: 8, x: '15%', y: '48%', size: 3, delay: 2.8, duration: 13.5, type: 'dot' },
  { id: 9, x: '76%', y: '44%', size: 3.5, delay: 1.1, duration: 14.5, type: 'dot' },
  { id: 10, x: '46%', y: '86%', size: 9, delay: 2.5, duration: 15.5, type: 'star' },
];

export function FloatingMotes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {MOTES.map((mote) => (
        <motion.div
          key={mote.id}
          style={{ left: mote.x, top: mote.y }}
          className="absolute"
          animate={{
            y: [-10, 12, -10],
            x: [-5, 7, -5],
            opacity: [0.18, 0.52, 0.18],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {mote.type === 'star' ? (
            <svg
              width={mote.size}
              height={mote.size}
              viewBox="0 0 16 16"
              fill="none"
              className="text-gold-antique/55"
            >
              <path
                d="M8 0.5L9.4 6.6L15.5 8L9.4 9.4L8 15.5L6.6 9.4L0.5 8L6.6 6.6L8 0.5Z"
                fill="currentColor"
              />
            </svg>
          ) : (
            <span
              className="block rounded-full bg-blush-deep/35"
              style={{
                width: mote.size,
                height: mote.size,
                boxShadow: '0 0 8px rgba(212, 180, 124, 0.35)',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
