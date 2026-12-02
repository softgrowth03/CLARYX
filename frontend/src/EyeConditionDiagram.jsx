import React, { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

function AnimatedRay({
  d,
  color = '#67e8f9',
  glowColor = 'rgba(103, 232, 249, 0.35)',
  width = 1.8,
  opacity = 1,
  dur = 2.4,
  delay = 0,
  dashed = false,
  photons = 2,
  photonRadius = 2.1,
}) {
  return (
    <g>
      {/* Translucent optical guide beam */}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeOpacity={dashed ? opacity * 0.32 : opacity * 0.28}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '3 4' : undefined}
      />

      {/* Flowing wavefront stream */}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeOpacity={opacity}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={dashed ? 'eye-ray-stream is-dashed' : 'eye-ray-stream'}
        style={{
          animationDuration: `${dur}s`,
          animationDelay: `${delay}s`,
        }}
      />

      {/* Moving luminous photon pulses along the exact ray path */}
      {Array.from({ length: photons }).map((_, idx) => {
        const offset = -(dur / photons) * idx + delay;
        return (
          <g key={idx} className="eye-ray-photon-group">
            <circle r={photonRadius * 2.1} fill={glowColor} />
            <circle r={photonRadius} fill="#ffffff" stroke={color} strokeWidth="0.9" />
            <animateMotion
              dur={`${dur}s`}
              begin={`${offset.toFixed(2)}s`}
              repeatCount="indefinite"
              path={d}
            />
          </g>
        );
      })}
    </g>
  );
}

export default function EyeConditionDiagram({ conditionId, corrected = false, compact = false }) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    try {
      if (isPlaying && typeof svg.unpauseAnimations === 'function') {
        svg.unpauseAnimations();
      } else if (!isPlaying && typeof svg.pauseAnimations === 'function') {
        svg.pauseAnimations();
      }
    } catch {
      // Ignore if SVG DOM animation methods are unavailable
    }
  }, [isPlaying, conditionId, corrected]);

  // Circular eyeball geometry inside 380x200 anatomical optical canvas
  const retinaX =
    conditionId === 'myopia'
      ? 340
      : conditionId === 'hypermetropia'
        ? 312
        : 326;
  const globeR = 63;
  const globeCx = retinaX - globeR;
  const corneaX = globeCx - globeR + 6;

  const lensSurfaceX = corneaX + 26;
  const showSpecLens = corrected;
  const specLensX = 112;

  const focusX =
    corrected
      ? retinaX
      : conditionId === 'myopia'
        ? 294
        : conditionId === 'hypermetropia'
          ? 352
          : conditionId === 'presbyopia'
            ? 358
            : 326;

  const isPresby = conditionId === 'presbyopia';
  const entryX = isPresby ? 38 : 16;

  const statusBadge = corrected
    ? 'SHARP FOCUS ON RETINA'
    : conditionId === 'myopia'
      ? 'FOCUSES EARLY (IN FRONT)'
      : conditionId === 'astigmatism'
        ? 'TWO SEPARATED FOCAL PLANES'
        : 'FOCUSES BEHIND RETINA';

  const outerUpperY = isPresby ? 100 : 66;
  const outerLowerY = isPresby ? 100 : 134;
  const innerUpperY = isPresby ? 100 : 82;
  const innerLowerY = isPresby ? 100 : 118;

  const corneaOuterU = isPresby ? 68 : 66;
  const corneaOuterL = isPresby ? 132 : 134;
  const corneaInnerU = isPresby ? 82 : 82;
  const corneaInnerL = isPresby ? 118 : 118;

  const adjCorneaOuterU = !showSpecLens
    ? corneaOuterU
    : conditionId === 'myopia'
      ? corneaOuterU - 6
      : corneaOuterU + 7;
  const adjCorneaOuterL = !showSpecLens
    ? corneaOuterL
    : conditionId === 'myopia'
      ? corneaOuterL + 6
      : corneaOuterL - 7;
  const adjCorneaInnerU = !showSpecLens
    ? corneaInnerU
    : conditionId === 'myopia'
      ? corneaInnerU - 3
      : corneaInnerU + 4;
  const adjCorneaInnerL = !showSpecLens
    ? corneaInnerL
    : conditionId === 'myopia'
      ? corneaInnerL + 3
      : corneaInnerL - 4;

  // Linear projection from lensSurfaceX -> focusTarget evaluated at evalX
  const projectY = (startY, targetX, evalX) => {
    const t = (evalX - lensSurfaceX) / (targetX - lensSurfaceX);
    return +(startY + (100 - startY) * t).toFixed(1);
  };

  const projectAtRetina = (startY) => {
    if (corrected) return 100;
    return projectY(startY, focusX, retinaX);
  };

  // Precomputed Astigmatism coordinates so steep rays intersect dead-center at (290, 100)
  const astigSteepFocusX = 290;
  const astigFlatFocusX = 354;
  const astigSteepRetU = projectY(66, astigSteepFocusX, retinaX);
  const astigSteepRetL = projectY(134, astigSteepFocusX, retinaX);
  const astigFlatRetU = projectY(80, astigFlatFocusX, retinaX);
  const astigFlatRetL = projectY(120, astigFlatFocusX, retinaX);

  return (
    <div className={`eye-diagram-wrap ${compact ? 'is-compact' : ''} ${!isPlaying ? 'is-paused' : ''}`}>
      {compact ? (
        <span className="eye-live-chip" aria-hidden="true">
          <i /> LIVE RAYS
        </span>
      ) : (
        <div className="eye-diagram-top">
          <div className="eye-diag-heading">
            <span className="eye-diag-kicker">
              {corrected ? 'WITH CORRECTIVE LENS' : 'UNCORRECTED EYE ANATOMY'}
            </span>
            <button
              type="button"
              className={`eye-video-toggle ${isPlaying ? 'is-playing' : ''}`}
              onClick={() => setIsPlaying(prev => !prev)}
              aria-label={isPlaying ? 'Pause light ray animation' : 'Play light ray animation'}
            >
              {isPlaying ? <Pause size={11} /> : <Play size={11} />}
              <span>{isPlaying ? 'Live Video' : 'Paused'}</span>
            </button>
          </div>
          <span className={`eye-focus-badge ${corrected ? 'is-sharp' : 'is-blur'}`}>
            {statusBadge}
          </span>
        </div>
      )}

      <svg
        ref={svgRef}
        className="eye-diagram-svg"
        viewBox="0 0 380 200"
        role="img"
        aria-label={`Animated optical ray-tracing video for ${conditionId}${corrected ? ' with corrective lens' : ''}`}
      >
        <defs>
          <radialGradient id={`${uid}-globe`} cx="45%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(26, 62, 102, 0.36)" />
            <stop offset="75%" stopColor="rgba(12, 32, 54, 0.72)" />
            <stop offset="100%" stopColor="rgba(7, 20, 36, 0.92)" />
          </radialGradient>
          <linearGradient id={`${uid}-cryst`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isPresby && !corrected ? 'rgba(255, 204, 128, 0.52)' : 'rgba(165, 218, 255, 0.56)'} />
            <stop offset="100%" stopColor={isPresby && !corrected ? 'rgba(217, 119, 6, 0.36)' : 'rgba(92, 162, 224, 0.35)'} />
          </linearGradient>
          <linearGradient id={`${uid}-spec`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(147, 213, 255, 0.72)" />
            <stop offset="100%" stopColor="rgba(56, 152, 236, 0.45)" />
          </linearGradient>
        </defs>

        {/* Optical axis centerline */}
        <line x1="12" y1="100" x2="368" y2="100" stroke="rgba(255, 255, 255, 0.16)" strokeDasharray="4 4" />

        {/* Circular Eyeball Sclera + Cornea dome */}
        <circle
          cx={globeCx}
          cy="100"
          r={globeR}
          fill={`url(#${uid}-globe)`}
          stroke="rgba(130, 186, 232, 0.55)"
          strokeWidth="1.6"
        />
        <path
          d={`M ${corneaX + 14} 54 Q ${corneaX - 28} 100 ${corneaX + 14} 146`}
          fill="rgba(130, 198, 255, 0.12)"
          stroke={conditionId === 'astigmatism' && !corrected ? '#f59e0b' : '#7cc6ff'}
          strokeWidth={conditionId === 'astigmatism' ? '2.2' : '1.6'}
        />

        {/* Retina Sensitive Arc along posterior back wall */}
        <path
          d={`M ${retinaX - 21} 53 Q ${retinaX + 14} 100 ${retinaX - 21} 147`}
          fill="none"
          stroke={corrected ? '#34d399' : '#f59e0b'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <text x={retinaX - 2} y="34" textAnchor="end" fill="#ffd97d" fontSize="8.5" fontWeight="700" letterSpacing="0.8">
          RETINA
        </text>

        {/* Internal Crystalline Lens */}
        <path
          d={`M ${lensSurfaceX} 64 Q ${lensSurfaceX - 11} 100 ${lensSurfaceX} 136 Q ${lensSurfaceX + 12} 100 ${lensSurfaceX} 64 Z`}
          fill={`url(#${uid}-cryst)`}
          stroke={isPresby && !corrected ? '#fbbf24' : '#9ed8f2'}
          strokeWidth="1.4"
        />
        <text x={lensSurfaceX} y="149" textAnchor="middle" fill="#8fb3cc" fontSize="7.4" fontWeight="600">
          EYE LENS
        </text>

        {/* Near object dot for Presbyopia */}
        {isPresby && (
          <g>
            <circle cx={entryX} cy="100" r="8" fill="rgba(124, 198, 255, 0.22)" className="eye-focal-pulse" />
            <circle cx={entryX} cy="100" r="4.2" fill="#7cc6ff" />
            <text x={entryX} y="86" textAnchor="middle" fill="#bfe2ff" fontSize="8" fontWeight="700">
              NEAR 40 cm
            </text>
          </g>
        )}

        {/* Optional Eyeglass Corrective Lens */}
        {showSpecLens && (
          <g>
            {conditionId === 'myopia' ? (
              <path
                d={`M ${specLensX - 5} 52 Q ${specLensX + 3} 100 ${specLensX - 5} 148 L ${specLensX + 7} 148 Q ${specLensX - 1} 100 ${specLensX + 7} 52 Z`}
                fill={`url(#${uid}-spec)`}
                stroke="#7cc6ff"
                strokeWidth="1.5"
              />
            ) : (
              <path
                d={`M ${specLensX} 52 Q ${specLensX - 9} 100 ${specLensX} 148 Q ${specLensX + 9} 100 ${specLensX} 52 Z`}
                fill={`url(#${uid}-spec)`}
                stroke="#7cc6ff"
                strokeWidth="1.5"
              />
            )}
            <text x={specLensX} y="42" textAnchor="middle" fill="#7cc6ff" fontSize="8" fontWeight="700">
              {conditionId === 'myopia' ? 'CONCAVE (−)' : conditionId === 'astigmatism' ? 'TORIC CYL' : conditionId === 'presbyopia' ? 'ADD (+)' : 'CONVEX (+)'}
            </text>
          </g>
        )}

        {/* Animated Optical Light Rays */}
        {conditionId === 'astigmatism' ? (
          showSpecLens ? (
            <>
              <AnimatedRay
                d={`M ${entryX} 66 L ${specLensX} 66 L ${lensSurfaceX} 70 L ${retinaX} 100`}
                color="#60a5fa"
                glowColor="rgba(96, 165, 250, 0.42)"
                width={1.8}
                dur={2.4}
              />
              <AnimatedRay
                d={`M ${entryX} 134 L ${specLensX} 134 L ${lensSurfaceX} 130 L ${retinaX} 100`}
                color="#60a5fa"
                glowColor="rgba(96, 165, 250, 0.42)"
                width={1.8}
                dur={2.4}
                delay={-0.3}
              />
              <AnimatedRay
                d={`M ${entryX} 80 L ${specLensX} 80 L ${lensSurfaceX} 82 L ${retinaX} 100`}
                color="#fbbf24"
                glowColor="rgba(251, 191, 36, 0.38)"
                width={1.6}
                dur={2.5}
                delay={-0.8}
                photonRadius={1.8}
              />
              <AnimatedRay
                d={`M ${entryX} 120 L ${specLensX} 120 L ${lensSurfaceX} 118 L ${retinaX} 100`}
                color="#fbbf24"
                glowColor="rgba(251, 191, 36, 0.38)"
                width={1.6}
                dur={2.5}
                delay={-1.1}
                photonRadius={1.8}
              />
            </>
          ) : (
            <>
              {/* Steep vertical meridian focuses early at x = 290 and diverges onto retina */}
              <AnimatedRay
                d={`M 16 66 L ${lensSurfaceX} 66 L ${astigSteepFocusX} 100 L ${retinaX} ${astigSteepRetU}`}
                color="#60a5fa"
                glowColor="rgba(96, 165, 250, 0.42)"
                width={1.8}
                dur={2.4}
              />
              <AnimatedRay
                d={`M 16 134 L ${lensSurfaceX} 134 L ${astigSteepFocusX} 100 L ${retinaX} ${astigSteepRetL}`}
                color="#60a5fa"
                glowColor="rgba(96, 165, 250, 0.42)"
                width={1.8}
                dur={2.4}
                delay={-0.35}
              />

              {/* Flat meridian converges slower toward x = 354 behind retina */}
              <AnimatedRay
                d={`M 16 80 L ${lensSurfaceX} 80 L ${retinaX} ${astigFlatRetU}`}
                color="#fbbf24"
                glowColor="rgba(251, 191, 36, 0.42)"
                width={1.7}
                dur={2.7}
                delay={-0.9}
                photonRadius={1.8}
              />
              <AnimatedRay
                d={`M 16 120 L ${lensSurfaceX} 120 L ${retinaX} ${astigFlatRetL}`}
                color="#fbbf24"
                glowColor="rgba(251, 191, 36, 0.42)"
                width={1.7}
                dur={2.7}
                delay={-1.25}
                photonRadius={1.8}
              />
              <AnimatedRay
                d={`M ${retinaX} ${astigFlatRetU} L ${astigFlatFocusX} 100`}
                color="#fbbf24"
                glowColor="rgba(251, 191, 36, 0.3)"
                width={1.3}
                opacity={0.75}
                dur={1.4}
                dashed
                photons={1}
                photonRadius={1.4}
              />
              <AnimatedRay
                d={`M ${retinaX} ${astigFlatRetL} L ${astigFlatFocusX} 100`}
                color="#fbbf24"
                glowColor="rgba(251, 191, 36, 0.3)"
                width={1.3}
                opacity={0.75}
                dur={1.4}
                delay={-0.5}
                dashed
                photons={1}
                photonRadius={1.4}
              />

              {/* Blur spread + dual split focal nodes */}
              <line x1={retinaX} y1={astigSteepRetL} x2={retinaX} y2={astigSteepRetU} stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
              <circle cx={astigSteepFocusX} cy="100" r="8" fill="rgba(96, 165, 250, 0.25)" className="eye-focal-pulse" />
              <circle cx={astigSteepFocusX} cy="100" r="4" fill="#60a5fa" />
              <circle cx={astigFlatFocusX} cy="100" r="8" fill="rgba(251, 191, 36, 0.25)" className="eye-focal-pulse" />
              <circle cx={astigFlatFocusX} cy="100" r="4" fill="#fbbf24" />
              <text x="275" y="182" textAnchor="middle" fill="#93c5fd" fontSize="8" fontWeight="700">2 SPLIT FOCAL PLANES</text>
            </>
          )
        ) : (
          <>
            {/* Top & Bottom Outer Rays */}
            {showSpecLens ? (
              <>
                <AnimatedRay
                  d={`M ${entryX} ${outerUpperY} L ${specLensX} ${isPresby ? 68 : outerUpperY} L ${lensSurfaceX} ${adjCorneaOuterU} L ${retinaX} 100`}
                  color="#67e8f9"
                  dur={2.4}
                />
                <AnimatedRay
                  d={`M ${entryX} ${outerLowerY} L ${specLensX} ${isPresby ? 132 : outerLowerY} L ${lensSurfaceX} ${adjCorneaOuterL} L ${retinaX} 100`}
                  color="#67e8f9"
                  dur={2.4}
                  delay={-0.35}
                />
              </>
            ) : conditionId === 'myopia' ? (
              <>
                {/* Continuous beam converges early at focusX then spreads across retina */}
                <AnimatedRay
                  d={`M ${entryX} ${outerUpperY} L ${lensSurfaceX} ${corneaOuterU} L ${focusX} 100 L ${retinaX} ${projectAtRetina(corneaOuterU)}`}
                  color="#67e8f9"
                  dur={2.5}
                />
                <AnimatedRay
                  d={`M ${entryX} ${outerLowerY} L ${lensSurfaceX} ${corneaOuterL} L ${focusX} 100 L ${retinaX} ${projectAtRetina(corneaOuterL)}`}
                  color="#67e8f9"
                  dur={2.5}
                  delay={-0.35}
                />
              </>
            ) : (
              <>
                <AnimatedRay
                  d={`M ${entryX} ${outerUpperY} L ${lensSurfaceX} ${corneaOuterU} L ${retinaX} ${projectAtRetina(corneaOuterU)}`}
                  color="#67e8f9"
                  dur={2.4}
                />
                <AnimatedRay
                  d={`M ${entryX} ${outerLowerY} L ${lensSurfaceX} ${corneaOuterL} L ${retinaX} ${projectAtRetina(corneaOuterL)}`}
                  color="#67e8f9"
                  dur={2.4}
                  delay={-0.35}
                />
              </>
            )}

            {/* Inner Rays */}
            {!isPresby && (
              showSpecLens ? (
                <>
                  <AnimatedRay
                    d={`M ${entryX} ${innerUpperY} L ${specLensX} ${innerUpperY} L ${lensSurfaceX} ${adjCorneaInnerU} L ${retinaX} 100`}
                    color="#7dd3fc"
                    glowColor="rgba(125, 211, 252, 0.34)"
                    width={1.4}
                    opacity={0.78}
                    dur={2.4}
                    delay={-0.75}
                    photonRadius={1.6}
                  />
                  <AnimatedRay
                    d={`M ${entryX} ${innerLowerY} L ${specLensX} ${innerLowerY} L ${lensSurfaceX} ${adjCorneaInnerL} L ${retinaX} 100`}
                    color="#7dd3fc"
                    glowColor="rgba(125, 211, 252, 0.34)"
                    width={1.4}
                    opacity={0.78}
                    dur={2.4}
                    delay={-1.1}
                    photonRadius={1.6}
                  />
                </>
              ) : conditionId === 'myopia' ? (
                <>
                  <AnimatedRay
                    d={`M ${entryX} ${innerUpperY} L ${lensSurfaceX} ${corneaInnerU} L ${focusX} 100 L ${retinaX} ${projectAtRetina(corneaInnerU)}`}
                    color="#7dd3fc"
                    glowColor="rgba(125, 211, 252, 0.34)"
                    width={1.4}
                    opacity={0.78}
                    dur={2.5}
                    delay={-0.75}
                    photonRadius={1.6}
                  />
                  <AnimatedRay
                    d={`M ${entryX} ${innerLowerY} L ${lensSurfaceX} ${corneaInnerL} L ${focusX} 100 L ${retinaX} ${projectAtRetina(corneaInnerL)}`}
                    color="#7dd3fc"
                    glowColor="rgba(125, 211, 252, 0.34)"
                    width={1.4}
                    opacity={0.78}
                    dur={2.5}
                    delay={-1.1}
                    photonRadius={1.6}
                  />
                </>
              ) : (
                <>
                  <AnimatedRay
                    d={`M ${entryX} ${innerUpperY} L ${lensSurfaceX} ${corneaInnerU} L ${retinaX} ${projectAtRetina(corneaInnerU)}`}
                    color="#7dd3fc"
                    glowColor="rgba(125, 211, 252, 0.34)"
                    width={1.4}
                    opacity={0.78}
                    dur={2.4}
                    delay={-0.75}
                    photonRadius={1.6}
                  />
                  <AnimatedRay
                    d={`M ${entryX} ${innerLowerY} L ${lensSurfaceX} ${corneaInnerL} L ${retinaX} ${projectAtRetina(corneaInnerL)}`}
                    color="#7dd3fc"
                    glowColor="rgba(125, 211, 252, 0.34)"
                    width={1.4}
                    opacity={0.78}
                    dur={2.4}
                    delay={-1.1}
                    photonRadius={1.6}
                  />
                </>
              )
            )}

            {/* Focal / Blur Overlays when Uncorrected */}
            {!corrected && conditionId === 'myopia' && (
              <>
                <line x1={retinaX} y1={projectAtRetina(corneaOuterU)} x2={retinaX} y2={projectAtRetina(corneaOuterL)} stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
                <circle cx={focusX} cy="100" r="9" fill="rgba(251, 191, 36, 0.25)" className="eye-focal-pulse" />
                <circle cx={focusX} cy="100" r="4.5" fill="#fbbf24" />
                <text x={focusX - 8} y="180" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="700">EARLY FOCUS</text>
              </>
            )}

            {!corrected && (conditionId === 'hypermetropia' || conditionId === 'presbyopia') && (
              <>
                <AnimatedRay
                  d={`M ${retinaX} ${projectAtRetina(corneaOuterU)} L ${focusX} 100`}
                  color="#fbbf24"
                  glowColor="rgba(251, 191, 36, 0.32)"
                  width={1.4}
                  opacity={0.85}
                  dur={1.3}
                  dashed
                  photons={1}
                  photonRadius={1.5}
                />
                <AnimatedRay
                  d={`M ${retinaX} ${projectAtRetina(corneaOuterL)} L ${focusX} 100`}
                  color="#fbbf24"
                  glowColor="rgba(251, 191, 36, 0.32)"
                  width={1.4}
                  opacity={0.85}
                  dur={1.3}
                  delay={-0.5}
                  dashed
                  photons={1}
                  photonRadius={1.5}
                />
                <line x1={retinaX} y1={projectAtRetina(corneaOuterU)} x2={retinaX} y2={projectAtRetina(corneaOuterL)} stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
                <circle cx={focusX} cy="100" r="9" fill="rgba(251, 191, 36, 0.25)" className="eye-focal-pulse" />
                <circle cx={focusX} cy="100" r="4.5" fill="#fbbf24" />
                <text x="328" y="180" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="700">FOCUS BEHIND RETINA</text>
              </>
            )}
          </>
        )}

        {/* Sharp retinal focal marker when corrected */}
        {corrected && (
          <>
            <circle cx={retinaX} cy="100" r="10" fill="rgba(52, 211, 153, 0.26)" className="eye-focal-pulse" />
            <circle cx={retinaX} cy="100" r="5" fill="#34d399" />
            <text x={retinaX - 18} y="180" textAnchor="middle" fill="#34d399" fontSize="8.2" fontWeight="700">
              SHARP RETINAL FOCUS
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
