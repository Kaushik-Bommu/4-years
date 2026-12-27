import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Ambient background music controller.
 *
 * Plays `/music/our-song.mp3` continuously on loop.
 */
export const MusicPlayer = forwardRef(function MusicPlayer({ visible = true }, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioElRef = useRef(null);

  const playAudio = async () => {
    const audio = audioElRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    audio.loop = true;
    try {
      await audio.play();
    } catch {
      // Autoplay was blocked; user can start playback with the button
    }
  };

  useImperativeHandle(ref, () => ({
    play: playAudio,
  }));

  const togglePlay = async () => {
    const audio = audioElRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      return;
    }
    await playAudio();
  };

  return (
    <>
      <audio
        ref={audioElRef}
        src="./music/our-song.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="hidden"
      />
      {visible && (
        <motion.button
          type="button"
          onClick={togglePlay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          title={isPlaying ? 'Pause background music' : 'Play background music'}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-sepia/25 bg-ivory/85 px-4 py-2 text-xs font-serif tracking-widest uppercase text-sepia-dark shadow-polaroid backdrop-blur-md transition-all duration-300 hover:border-blush-deep/50 hover:bg-ivory hover:text-sepia-ink"
        >
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5 text-blush-deep" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-sepia" />
          )}
          <span className="hidden sm:inline">{isPlaying ? 'Playing' : 'Play Music'}</span>
          {isPlaying && (
            <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
              {[0, 1, 2].map((bar) => (
                <motion.span
                  key={bar}
                  className="w-[2px] rounded-full bg-blush-deep/80"
                  animate={{ height: ['35%', '100%', '45%'] }}
                  transition={{
                    duration: 0.9 + bar * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: bar * 0.12,
                  }}
                />
              ))}
            </span>
          )}
        </motion.button>
      )}
    </>
  );
});
