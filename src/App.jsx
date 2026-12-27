import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { IntroGate } from './components/IntroGate';
import { VintageMapBackground } from './components/VintageMapBackground';
import { PaperGrain } from './components/PaperGrain';
import { FloatingMotes } from './components/FloatingMotes';
import { MusicPlayer } from './components/MusicPlayer';
import { PolaroidCard } from './components/PolaroidCard';
import { MemoryModal } from './components/MemoryModal';
import { ClosingLetter } from './components/ClosingLetter';
import { MEMORIES, SITE_COPY } from './data/memories';

// Natural asymmetric vertical rhythm offsets for desktop scrapbook feel
const OFFSET_CLASSES = [
  'md:mt-2',
  'md:mt-20',
  'md:-mt-4',
  'md:mt-10',
  'md:-mt-8',
  'md:mt-16',
  'md:mt-6',
  'md:-mt-6',
  'md:mt-14',
];

export default function App() {
  const [entered, setEntered] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const musicRef = useRef(null);

  const handleEnter = useCallback(() => {
    musicRef.current?.play();
    setEntered(true);
  }, []);

  // Prevent background scrolling while the opening gate is displayed
  useEffect(() => {
    if (!entered) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [entered]);

  const selectedIndex = MEMORIES.findIndex((m) => m.id === selectedId);
  const selectedMemory = selectedIndex >= 0 ? MEMORIES[selectedIndex] : null;

  const handleClose = useCallback(() => setSelectedId(null), []);

  const handleNavigate = useCallback((direction) => {
    setSelectedId((prevId) => {
      const idx = MEMORIES.findIndex((m) => m.id === prevId);
      if (idx < 0) return prevId;
      const nextIdx = (idx + direction + MEMORIES.length) % MEMORIES.length;
      return MEMORIES[nextIdx].id;
    });
  }, []);

  return (
    <LayoutGroup>
      <div className="relative min-h-screen w-full overflow-x-clip bg-ivory text-sepia-ink">
        <AnimatePresence>
          {!entered && <IntroGate onEnter={handleEnter} />}
        </AnimatePresence>

        {/* Vintage illustrated India (left) & Georgia (right) maps + glowing connecting arc */}
        <VintageMapBackground />

        {/* Subtle warm scrapbook paper grain & vignette */}
        <PaperGrain />

        {/* Extremely delicate drifting specks and faint stars */}
        <FloatingMotes />

        {/* Main Scrapbook Content */}
        <motion.main
          initial={false}
          animate={entered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, delay: entered ? 0.25 : 0 }}
          className="relative z-20"
        >
          {/* Hero Header */}
          <header className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-10 pt-14 text-center sm:pb-14 sm:pt-20">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={entered ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.85 }}
              className="font-hand text-2xl sm:text-3xl text-blush-deep"
            >
              {SITE_COPY.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={entered ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-5xl sm:text-7xl md:text-[5.25rem] font-normal tracking-tight text-sepia-ink drop-shadow-[0_1px_16px_rgba(250,246,240,0.9)]"
            >
              {SITE_COPY.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={entered ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.68, duration: 0.95 }}
              className="mt-5 max-w-xl font-serif text-lg sm:text-xl italic leading-relaxed text-sepia-dark/90 drop-shadow-[0_1px_12px_rgba(250,246,240,0.95)]"
            >
              {SITE_COPY.hero.subtitle}
            </motion.p>

            {/* Delicate country bridge caption */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={entered ? { opacity: 1 } : {}}
              transition={{ delay: 0.88, duration: 1.0 }}
              className="mt-8 flex items-center gap-3 sm:gap-5 rounded-full border border-sepia-light/25 bg-ivory/75 px-5 py-2 backdrop-blur-sm shadow-sm"
            >
              <span className="font-serif text-[11px] uppercase tracking-[0.22em] text-sepia-dark">
                India
              </span>
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-[1px] w-6 bg-sepia-light/55" />
                <span className="h-1.5 w-1.5 rounded-full bg-blush-deep/80" />
                <span className="h-[1px] w-6 bg-sepia-light/55" />
              </span>
              <span className="font-serif text-[11px] uppercase tracking-[0.22em] text-sepia-dark">
                Georgia
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={entered ? { opacity: 0.72 } : {}}
              transition={{ delay: 1.05, duration: 1.0 }}
              className="mt-4 font-serif text-xs italic tracking-wide text-sepia"
            >
              {SITE_COPY.mapLabels.distanceNote} &nbsp;·&nbsp; Click any photograph to read its letter
            </motion.p>
          </header>

          {/* Artistic Polaroid Collage floating over the vintage India & Georgia maps */}
          <section
            aria-label="Our memories scrapbook"
            className="relative mx-auto max-w-[1260px] px-5 py-6 sm:px-8 md:py-10"
          >
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20">
              {MEMORIES.map((memory, index) => (
                <div
                  key={memory.id}
                  className={`flex items-center justify-center ${OFFSET_CLASSES[index % OFFSET_CLASSES.length]}`}
                >
                  <PolaroidCard
                    memory={memory}
                    index={index}
                    isSelected={selectedId === memory.id}
                    onSelect={(m) => setSelectedId(m.id)}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Elegant Closing Anniversary Letter */}
          <ClosingLetter />
        </motion.main>

        {/* Interactive Photo + Letter Modal */}
        <MemoryModal
          memory={selectedMemory}
          onClose={handleClose}
          onNavigate={handleNavigate}
          currentIndex={selectedIndex}
          total={MEMORIES.length}
        />

        {/* Ambient Music Play / Pause Control */}
        <MusicPlayer ref={musicRef} visible={entered} />
      </div>
    </LayoutGroup>
  );
}
