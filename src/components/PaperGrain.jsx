import React from 'react';

export function PaperGrain() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="paper-grain absolute inset-0" />
      <div className="paper-noise absolute inset-0 mix-blend-multiply opacity-70" />
      {/* Delicate vintage scrapbook vignette */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: 'inset 0 0 140px rgba(140, 116, 93, 0.14)',
        }}
      />
    </div>
  );
}
