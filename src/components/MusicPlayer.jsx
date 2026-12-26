import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Ambient music controller.
 *
 * Automatically tries `/music/our-song.mp3` if the user adds a personal track.
 * Otherwise, gently plays a warm, minimalist felt-piano chord progression
 * synthesized in-browser with the Web Audio API — so it works immediately
 * without any external audio links.
 */
const CHORD_PROGRESSION = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0],  // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 392.0],  // G6
];

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingCustomAudio, setUsingCustomAudio] = useState(false);
  const audioElRef = useRef(null);
  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const timerRef = useRef(null);
  const chordIndexRef = useRef(0);

  // Clean up audio nodes on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playWarmNote = (ctx, dest, freq, startOffset, duration, gainPeak) => {
    const osc = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startOffset);

    // Subtle warm overtone for a soft felt-piano texture
    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq * 2, startOffset);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.08, startOffset);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, startOffset);

    noteGain.gain.setValueAtTime(0.0001, startOffset);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak, startOffset + 0.14);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startOffset + duration);

    osc.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(dest);

    osc.start(startOffset);
    oscHarmonic.start(startOffset);
    osc.stop(startOffset + duration + 0.1);
    oscHarmonic.stop(startOffset + duration + 0.1);
  };

  const triggerChord = () => {
    const ctx = ctxRef.current;
    const dest = masterRef.current;
    if (!ctx || !dest) return;
    const chord = CHORD_PROGRESSION[chordIndexRef.current % CHORD_PROGRESSION.length];
    const now = ctx.currentTime;
    chord.forEach((freq, idx) => {
      playWarmNote(ctx, dest, freq, now + idx * 0.28, 4.4, idx === 0 ? 0.08 : 0.055);
    });
    chordIndexRef.current += 1;
  };

  const startSynth = () => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
    }

    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    masterRef.current.gain.cancelScheduledValues(ctx.currentTime);
    masterRef.current.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.6);

    triggerChord();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(triggerChord, 4200);
  };

  const stopSynth = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && masterRef.current) {
      const now = ctxRef.current.currentTime;
      masterRef.current.gain.cancelScheduledValues(now);
      masterRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  };

  const togglePlay = async () => {
    if (isPlaying) {
      if (usingCustomAudio && audioElRef.current) {
        audioElRef.current.pause();
      } else {
        stopSynth();
      }
      setIsPlaying(false);
      return;
    }

    // Attempt custom song if present in /public/music/our-song.mp3
    if (audioElRef.current && !usingCustomAudio) {
      try {
        audioElRef.current.volume = 0.4;
        await audioElRef.current.play();
        setUsingCustomAudio(true);
        setIsPlaying(true);
        return;
      } catch {
        // Fallback seamlessly to the built-in ambient felt-piano synth
      }
    } else if (usingCustomAudio && audioElRef.current) {
      try {
        await audioElRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fall through
      }
    }

    startSynth();
    setIsPlaying(true);
  };

  return (
    <>
      <audio
        ref={audioElRef}
        src="./music/our-song.mp3"
        loop
        preload="none"
        className="hidden"
      />
      <motion.button
        type="button"
        onClick={togglePlay}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause soft melody' : 'Play soft melody'}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-sepia/25 bg-ivory/85 px-4 py-2 text-xs font-serif tracking-widest uppercase text-sepia-dark shadow-polaroid backdrop-blur-md transition-all duration-300 hover:border-blush-deep/50 hover:bg-ivory hover:text-sepia-ink"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-blush-deep" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-sepia" />
        )}
        <span className="hidden sm:inline">{isPlaying ? 'Playing' : 'Soft Music'}</span>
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
    </>
  );
}
