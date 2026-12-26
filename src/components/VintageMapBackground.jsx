import React, { useEffect, useRef, useState } from 'react';
import { MAP_DATA } from '../data/mapPaths';
import { SITE_COPY } from '../data/memories';

function CompassRose({ x, y, size = 44 }) {
  const half = size / 2;
  return (
    <g transform={`translate(${x}, ${y})`} opacity="0.42">
      <circle cx="0" cy="0" r={half * 0.72} fill="none" stroke="#8C745D" strokeWidth="0.7" />
      <circle cx="0" cy="0" r={half * 0.62} fill="none" stroke="#8C745D" strokeWidth="0.4" strokeDasharray="2 2" />
      {/* Main 4 points */}
      <path d={`M0 ${-half} L4 -4 L0 0 Z`} fill="#7A624D" />
      <path d={`M0 ${-half} L-4 -4 L0 0 Z`} fill="none" stroke="#7A624D" strokeWidth="0.7" />
      <path d={`M0 ${half} L-4 4 L0 0 Z`} fill="#7A624D" />
      <path d={`M0 ${half} L4 4 L0 0 Z`} fill="none" stroke="#7A624D" strokeWidth="0.7" />
      <path d={`M${half} 0 L4 4 L0 0 Z`} fill="#7A624D" />
      <path d={`M${half} 0 L4 -4 L0 0 Z`} fill="none" stroke="#7A624D" strokeWidth="0.7" />
      <path d={`M${-half} 0 L-4 -4 L0 0 Z`} fill="#7A624D" />
      <path d={`M${-half} 0 L-4 4 L0 0 Z`} fill="none" stroke="#7A624D" strokeWidth="0.7" />
      {/* Diagonal ticks */}
      <path
        d={`M${half * 0.45} ${-half * 0.45} L${-half * 0.45} ${half * 0.45} M${-half * 0.45} ${-half * 0.45} L${half * 0.45} ${half * 0.45}`}
        stroke="#8C745D"
        strokeWidth="0.55"
      />
      <text
        x="0"
        y={-half - 5}
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="10"
        letterSpacing="0.12em"
        fill="#5E4B3B"
      >
        N
      </text>
    </g>
  );
}

function MountainPeak({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity="0.34">
      <path
        d="M -9 5 L 0 -6 L 9 5"
        fill="none"
        stroke="#7A624D"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 -6 L 2.8 5"
        fill="none"
        stroke="#7A624D"
        strokeWidth="0.7"
        opacity="0.7"
      />
    </g>
  );
}

function CityPin({ x, y, label, coords, labelDx = 0, labelDy = -16, anchor = 'middle', pinRef }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" fill="#D4B47C" opacity="0.2" />
      <circle cx={x} cy={y} r="6.5" fill="none" stroke="#B89763" strokeWidth="0.9" opacity="0.7" />
      <circle
        ref={pinRef}
        cx={x}
        cy={y}
        r="3.2"
        fill="#8C5E4E"
        stroke="#FAF6F0"
        strokeWidth="1.1"
      />
      <text
        x={x + labelDx}
        y={y + labelDy}
        textAnchor={anchor}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="14"
        fontWeight="600"
        letterSpacing="0.06em"
        fill="#4E3D30"
      >
        {label}
      </text>
      {coords && (
        <text
          x={x + labelDx}
          y={y + labelDy + 12}
          textAnchor={anchor}
          fontFamily="EB Garamond, Georgia, serif"
          fontSize="9.5"
          fontStyle="italic"
          letterSpacing="0.05em"
          fill="#8C745D"
          opacity="0.82"
        >
          {coords}
        </text>
      )}
    </g>
  );
}

export function VintageMapBackground() {
  const containerRef = useRef(null);
  const delhiPinRef = useRef(null);
  const tbilisiPinRef = useRef(null);
  const [arcPoints, setArcPoints] = useState(null);

  // Measure actual rendered coordinates of New Delhi and Tbilisi pins
  // so the curved glowing dotted arc connects them precisely on every viewport
  useEffect(() => {
    const updateArc = () => {
      const container = containerRef.current;
      const p1El = delhiPinRef.current;
      const p2El = tbilisiPinRef.current;
      if (!container || !p1El || !p2El) return;

      const cRect = container.getBoundingClientRect();
      const r1 = p1El.getBoundingClientRect();
      const r2 = p2El.getBoundingClientRect();

      const x1 = r1.left + r1.width / 2 - cRect.left;
      const y1 = r1.top + r1.height / 2 - cRect.top;
      const x2 = r2.left + r2.width / 2 - cRect.left;
      const y2 = r2.top + r2.height / 2 - cRect.top;

      // Quadratic control point arching gently upward across the paper
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const lift = Math.min(Math.max(dist * 0.24, 65), 170);
      const cx = (x1 + x2) / 2;
      const cy = Math.min(y1, y2) - lift;

      // Exact midpoint along the quadratic curve (t = 0.5) for the tiny glowing star
      const mx = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
      const my = 0.25 * y1 + 0.5 * cy + 0.25 * y2;

      setArcPoints({
        w: cRect.width,
        h: cRect.height,
        x1,
        y1,
        x2,
        y2,
        cx,
        cy,
        mx,
        my,
      });
    };

    const raf = requestAnimationFrame(updateArc);
    window.addEventListener('resize', updateArc);
    const ro = new ResizeObserver(updateArc);
    if (containerRef.current) ro.observe(containerRef.current);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateArc);
      ro.disconnect();
    };
  }, []);

  const { viewBox, india, georgia } = MAP_DATA;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ivory"
    >
      {/* Subtle vintage atlas paper backdrop wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 24% 48%, rgba(235, 224, 206, 0.52) 0%, transparent 56%), radial-gradient(ellipse at 76% 48%, rgba(233, 219, 204, 0.54) 0%, transparent 56%), linear-gradient(180deg, #FAF6F0 0%, #F4ECE0 52%, #F8F3EB 100%)',
        }}
      />

      {/* Fine double-ruled vintage map plate margins */}
      <div className="absolute inset-3 sm:inset-5 border border-sepia-light/25">
        <div className="absolute inset-1.5 border border-sepia-light/12" />
      </div>

      {/* Subtle center fold shadow mimicking an open antique scrapbook / atlas */}
      <div
        className="hidden md:block absolute top-0 bottom-0 left-1/2 w-24 -translate-x-1/2"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(140, 116, 93, 0.055) 48%, rgba(110, 88, 68, 0.09) 50%, rgba(140, 116, 93, 0.045) 53%, transparent 100%)',
        }}
      />

      {/* Split two-country vintage map layout */}
      <div className="relative grid h-full w-full grid-rows-2 md:grid-rows-1 md:grid-cols-2 md:translate-y-6">
        {/* ================= LEFT SIDE: INDIA ================= */}
        <div className="relative h-full w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${viewBox.w} ${viewBox.h}`}
            preserveAspectRatio="xMidYMid meet"
            className="h-full w-full opacity-[0.46] md:opacity-[0.82]"
          >
            <defs>
              <linearGradient id="indiaFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EADBC6" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#E4D2B9" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#DFCBB0" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="neighborFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F0E6D7" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#ECE1D0" stopOpacity="0.34" />
              </linearGradient>
              <radialGradient id="indiaVignette" cx="48%" cy="50%" r="54%">
                <stop offset="68%" stopColor="#FAF6F0" stopOpacity="0" />
                <stop offset="100%" stopColor="#FAF6F0" stopOpacity="0.9" />
              </radialGradient>
            </defs>

            {/* Latitude / Longitude antique graticule */}
            <path
              d={india.graticule}
              fill="none"
              stroke="#B3A08C"
              strokeWidth="0.6"
              strokeOpacity="0.28"
            />

            {/* Delicate coastal bathymetry engraving ripples */}
            <path
              d={india.country}
              fill="none"
              stroke="#A38B73"
              strokeWidth="18"
              strokeOpacity="0.065"
              strokeLinejoin="round"
            />
            <path
              d={india.country}
              fill="none"
              stroke="#8C745D"
              strokeWidth="9"
              strokeOpacity="0.09"
              strokeLinejoin="round"
            />
            <path
              d={india.country}
              fill="none"
              stroke="#8C745D"
              strokeWidth="3.5"
              strokeOpacity="0.14"
              strokeLinejoin="round"
            />

            {/* Softly recessed neighboring lands */}
            {india.neighbors.map((n) => (
              <path
                key={n.id}
                d={n.d}
                fill="url(#neighborFill)"
                stroke="#A8937D"
                strokeWidth="0.7"
                strokeOpacity="0.35"
                strokeDasharray="2.5 2.5"
              />
            ))}

            {/* India main illustrated landmass */}
            <path
              d={india.country}
              fill="url(#indiaFill)"
              stroke="#7A6048"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {india.siachen && (
              <path
                d={india.siachen}
                fill="url(#indiaFill)"
                stroke="#7A6048"
                strokeWidth="0.9"
              />
            )}

            {/* Subtle inner engraving edge line */}
            <path
              d={india.country}
              fill="none"
              stroke="#5E4B3B"
              strokeWidth="0.45"
              strokeOpacity="0.35"
            />

            {/* Delicate Himalayan ridge peaks */}
            {india.himalayaPeaks.map((pt, i) => (
              <MountainPeak key={`him-${i}`} x={pt.x} y={pt.y} scale={0.95 + (i % 2) * 0.18} />
            ))}

            {/* Vintage sea & region typography */}
            <text
              x={india.points.labelIndia.x}
              y={india.points.labelIndia.y + 8}
              textAnchor="middle"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="30"
              fontWeight="400"
              letterSpacing="0.32em"
              fill="#6C5541"
              opacity="0.72"
            >
              INDIA
            </text>

            <text
              x={india.points.himalayasLabel.x}
              y={india.points.himalayasLabel.y}
              textAnchor="middle"
              fontFamily="EB Garamond, Georgia, serif"
              fontSize="11.5"
              fontStyle="italic"
              letterSpacing="0.2em"
              fill="#8C745D"
              opacity="0.56"
              transform={`rotate(17, ${india.points.himalayasLabel.x}, ${india.points.himalayasLabel.y})`}
            >
              The Himalayas
            </text>

            <text
              x={india.points.arabianSea.x}
              y={india.points.arabianSea.y}
              textAnchor="middle"
              fontFamily="EB Garamond, Georgia, serif"
              fontSize="14"
              fontStyle="italic"
              letterSpacing="0.24em"
              fill="#927D68"
              opacity="0.5"
            >
              Arabian Sea
            </text>

            <text
              x={india.points.bayOfBengal.x}
              y={india.points.bayOfBengal.y}
              textAnchor="middle"
              fontFamily="EB Garamond, Georgia, serif"
              fontSize="13.5"
              fontStyle="italic"
              letterSpacing="0.2em"
              fill="#927D68"
              opacity="0.48"
            >
              Bay of Bengal
            </text>

            <text
              x={india.points.indianOcean.x}
              y={india.points.indianOcean.y}
              textAnchor="middle"
              fontFamily="EB Garamond, Georgia, serif"
              fontSize="13"
              fontStyle="italic"
              letterSpacing="0.28em"
              fill="#927D68"
              opacity="0.46"
            >
              Indian Ocean
            </text>

            {/* Subtle secondary cities */}
            {[
              { pt: india.points.mumbai, name: 'Mumbai', dx: -10, dy: 4, anchor: 'end' },
              { pt: india.points.kolkata, name: 'Kolkata', dx: 10, dy: 4, anchor: 'start' },
            ].map((city) => (
              <g key={city.name} opacity="0.58">
                <circle cx={city.pt.x} cy={city.pt.y} r="1.9" fill="#7A6048" />
                <text
                  x={city.pt.x + city.dx}
                  y={city.pt.y + city.dy}
                  textAnchor={city.anchor}
                  fontFamily="EB Garamond, Georgia, serif"
                  fontSize="10"
                  fill="#6E5845"
                >
                  {city.name}
                </text>
              </g>
            ))}

            {/* Primary city anchor pin: New Delhi */}
            <CityPin
              x={india.points.delhi.x}
              y={india.points.delhi.y}
              label={SITE_COPY.mapLabels.left.city}
              coords={SITE_COPY.mapLabels.left.coords}
              labelDx={-14}
              labelDy={-14}
              anchor="end"
              pinRef={delhiPinRef}
            />

            {/* Antique Compass Rose */}
            <CompassRose x={128} y={660} size={52} />

            {/* Soft parchment edge fade */}
            <rect x="0" y="0" width={viewBox.w} height={viewBox.h} fill="url(#indiaVignette)" />
          </svg>
        </div>

        {/* ================= RIGHT SIDE: GEORGIA (THE COUNTRY) ================= */}
        <div className="relative h-full w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${viewBox.w} ${viewBox.h}`}
            preserveAspectRatio="xMidYMid meet"
            className="h-full w-full opacity-[0.46] md:opacity-[0.82]"
          >
            <defs>
              <linearGradient id="georgiaFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EADBC6" stopOpacity="0.93" />
                <stop offset="52%" stopColor="#E6D2C2" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#DFCBB0" stopOpacity="0.91" />
              </linearGradient>
              <radialGradient id="georgiaVignette" cx="52%" cy="50%" r="54%">
                <stop offset="68%" stopColor="#FAF6F0" stopOpacity="0" />
                <stop offset="100%" stopColor="#FAF6F0" stopOpacity="0.9" />
              </radialGradient>
            </defs>

            {/* Latitude / Longitude antique graticule */}
            <path
              d={georgia.graticule}
              fill="none"
              stroke="#B3A08C"
              strokeWidth="0.6"
              strokeOpacity="0.28"
            />

            {/* Softly recessed surrounding lands (Russia, Turkey, Armenia, Azerbaijan) */}
            {georgia.neighbors.map((n) => (
              <path
                key={n.id}
                d={n.d}
                fill="url(#neighborFill)"
                stroke="#A8937D"
                strokeWidth="0.7"
                strokeOpacity="0.35"
                strokeDasharray="2.5 2.5"
              />
            ))}

            {/* Black Sea coastal engraving bathymetry ripples */}
            <path
              d={georgia.country}
              fill="none"
              stroke="#A38B73"
              strokeWidth="18"
              strokeOpacity="0.065"
              strokeLinejoin="round"
            />
            <path
              d={georgia.country}
              fill="none"
              stroke="#8C745D"
              strokeWidth="9"
              strokeOpacity="0.09"
              strokeLinejoin="round"
            />
            <path
              d={georgia.country}
              fill="none"
              stroke="#8C745D"
              strokeWidth="3.5"
              strokeOpacity="0.14"
              strokeLinejoin="round"
            />

            {/* Georgia main illustrated landmass (country) */}
            <path
              d={georgia.country}
              fill="url(#georgiaFill)"
              stroke="#7A6048"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Subtle inner engraving edge line */}
            <path
              d={georgia.country}
              fill="none"
              stroke="#5E4B3B"
              strokeWidth="0.45"
              strokeOpacity="0.35"
            />

            {/* Greater & Lesser Caucasus mountain hachure peaks */}
            {georgia.caucasusPeaks.map((pt, i) => (
              <MountainPeak key={`gc-${i}`} x={pt.x} y={pt.y} scale={1.15 + (i % 2) * 0.22} />
            ))}
            {georgia.lesserPeaks.map((pt, i) => (
              <MountainPeak key={`lc-${i}`} x={pt.x} y={pt.y} scale={0.78} />
            ))}

            {/* Country & sea labels */}
            <text
              x={georgia.points.labelGeorgia.x}
              y={georgia.points.labelGeorgia.y + 4}
              textAnchor="middle"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="28"
              fontWeight="400"
              letterSpacing="0.28em"
              fill="#6C5541"
              opacity="0.72"
            >
              GEORGIA
            </text>

            <text
              x={georgia.points.caucasusLabel.x}
              y={georgia.points.caucasusLabel.y - 6}
              textAnchor="middle"
              fontFamily="EB Garamond, Georgia, serif"
              fontSize="11.5"
              fontStyle="italic"
              letterSpacing="0.22em"
              fill="#8C745D"
              opacity="0.58"
              transform={`rotate(14, ${georgia.points.caucasusLabel.x}, ${georgia.points.caucasusLabel.y})`}
            >
              Greater Caucasus
            </text>

            <text
              x={georgia.points.blackSea.x - 16}
              y={georgia.points.blackSea.y}
              textAnchor="middle"
              fontFamily="EB Garamond, Georgia, serif"
              fontSize="15"
              fontStyle="italic"
              letterSpacing="0.24em"
              fill="#927D68"
              opacity="0.52"
              transform={`rotate(-18, ${georgia.points.blackSea.x - 16}, ${georgia.points.blackSea.y})`}
            >
              Black Sea
            </text>

            {/* Very faint neighbor names for geographical clarity */}
            {[
              { pt: georgia.points.armeniaLabel, name: 'ARMENIA' },
              { pt: georgia.points.azerbaijanLabel, name: 'AZERBAIJAN' },
              { pt: georgia.points.turkeyLabel, name: 'TURKEY' },
            ].map((nb) => (
              <text
                key={nb.name}
                x={nb.pt.x}
                y={nb.pt.y}
                textAnchor="middle"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="10.5"
                letterSpacing="0.26em"
                fill="#9A8570"
                opacity="0.4"
              >
                {nb.name}
              </text>
            ))}

            {/* Subtle secondary cities: Batumi & Kutaisi */}
            {[
              { pt: georgia.points.batumi, name: 'Batumi', dx: -10, dy: 4, anchor: 'end' },
              { pt: georgia.points.kutaisi, name: 'Kutaisi', dx: 0, dy: -9, anchor: 'middle' },
            ].map((city) => (
              <g key={city.name} opacity="0.58">
                <circle cx={city.pt.x} cy={city.pt.y} r="1.9" fill="#7A6048" />
                <text
                  x={city.pt.x + city.dx}
                  y={city.pt.y + city.dy}
                  textAnchor={city.anchor}
                  fontFamily="EB Garamond, Georgia, serif"
                  fontSize="10"
                  fill="#6E5845"
                >
                  {city.name}
                </text>
              </g>
            ))}

            {/* Primary city anchor pin: Tbilisi */}
            <CityPin
              x={georgia.points.tbilisi.x}
              y={georgia.points.tbilisi.y}
              label={SITE_COPY.mapLabels.right.city}
              coords={SITE_COPY.mapLabels.right.coords}
              labelDx={14}
              labelDy={-14}
              anchor="start"
              pinRef={tbilisiPinRef}
            />

            {/* Antique Compass Rose */}
            <CompassRose x={670} y={660} size={48} />

            {/* Soft parchment edge fade */}
            <rect x="0" y="0" width={viewBox.w} height={viewBox.h} fill="url(#georgiaVignette)" />
          </svg>
        </div>
      </div>

      {/* ================= CONNECTING GLOWING DOTTED ARC ================= */}
      {arcPoints && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={`0 0 ${arcPoints.w} ${arcPoints.h}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B89763" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#D7A79B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#B89763" stopOpacity="0.65" />
            </linearGradient>
            <filter id="softGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="starHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F8E2C8" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#D9B382" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D9B382" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle wide warm glow along the curved route */}
          <path
            d={`M ${arcPoints.x1} ${arcPoints.y1} Q ${arcPoints.cx} ${arcPoints.cy} ${arcPoints.x2} ${arcPoints.y2}`}
            fill="none"
            stroke="#D7B9AE"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#softGoldGlow)"
            className="arc-glow"
            opacity="0.35"
          />

          {/* Crisp thin dotted line connecting India & Georgia */}
          <path
            d={`M ${arcPoints.x1} ${arcPoints.y1} Q ${arcPoints.cx} ${arcPoints.cy} ${arcPoints.x2} ${arcPoints.y2}`}
            fill="none"
            stroke="url(#connectionGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="3.5 7.5"
            className="arc-dash"
          />

          {/* Tiny luminous star at the midpoint of the connecting curve */}
          <g transform={`translate(${arcPoints.mx}, ${arcPoints.my})`}>
            <circle cx="0" cy="0" r="18" fill="url(#starHalo)" className="star-pulse" />
            <path
              d="M0 -8.5 L1.9 -1.9 L8.5 0 L1.9 1.9 L0 8.5 L-1.9 1.9 L-8.5 0 L-1.9 -1.9 Z"
              fill="#F5E1C2"
              stroke="#B89763"
              strokeWidth="0.6"
              filter="url(#softGoldGlow)"
              className="star-pulse"
            />
          </g>
        </svg>
      )}
    </div>
  );
}
