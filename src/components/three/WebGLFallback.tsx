'use client';

import React from 'react';
import type { SectionId } from '@/data/motale';

interface WebGLFallbackProps {
  activeSection: SectionId;
  manualExplode?: boolean;
  reason?: string;
}

/**
 * Graceful high-craft editorial SVG fallback when WebGL is unavailable or fails.
 */
export function WebGLFallback({
  activeSection,
  manualExplode = false,
  reason,
}: WebGLFallbackProps) {
  const rotationMap: Record<SectionId, number> = {
    hero: 0,
    'the-idea': -3,
    'the-form': -5,
    'the-handle': 4,
    'the-material': -2,
    'the-neck': 2,
    'the-steel-base': -9,
  };
  const tilt = rotationMap[activeSection] ?? 0;
  const isExploded = activeSection === 'the-neck' || manualExplode;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center select-none"
      role="img"
      aria-label="MOTALE Sculptural Form 1 Litre Terracotta Bottle"
    >
      <svg
        viewBox="0 0 360 660"
        className="h-[78vh] w-auto transition-transform duration-700 ease-out drop-shadow-[0_28px_42px_rgba(48,37,31,0.22)]"
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        <defs>
          <linearGradient id="terracottaBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#853D26" />
            <stop offset="32%" stopColor="#B86244" />
            <stop offset="68%" stopColor="#A65337" />
            <stop offset="100%" stopColor="#773520" />
          </linearGradient>
          <linearGradient id="steelBase" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B8E90" />
            <stop offset="35%" stopColor="#E4E6E3" />
            <stop offset="65%" stopColor="#BFC2C0" />
            <stop offset="100%" stopColor="#787B7D" />
          </linearGradient>
        </defs>

        {/* Cap + Loop Handle Sub-Assembly */}
        <g
          className="transition-transform duration-700 ease-out"
          style={{
            transform: isExploded ? 'translateY(-36px)' : 'translateY(0px)',
          }}
        >
          <path
            d="M 142 146 C 134 92, 154 74, 180 74 C 206 74, 226 92, 218 146"
            fill="none"
            stroke="#9B4D33"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <rect
            x="135"
            y="134"
            width="90"
            height="44"
            rx="14"
            fill="url(#terracottaBody)"
          />
        </g>

        {/* Silicone Gasket (revealed on exploded) */}
        <rect
          x="140"
          y="174"
          width="80"
          height="7"
          rx="3"
          fill="#252321"
          className="transition-transform duration-700 ease-out"
          style={{
            transform: isExploded ? 'translateY(-18px)' : 'translateY(0px)',
            opacity: isExploded ? 1 : 0,
          }}
        />

        {/* Metallic Sealing Ring */}
        <rect
          x="134"
          y="176"
          width="92"
          height="14"
          rx="5"
          fill="url(#steelBase)"
          className="transition-transform duration-700 ease-out"
          style={{
            transform: isExploded ? 'translateY(-8px)' : 'translateY(0px)',
          }}
        />

        {/* Sculptural Organic Hourglass Body */}
        <path
          d="M 138 190
             C 138 214, 108 234, 104 266
             C 100 302, 118 328, 118 358
             C 118 390, 92 434, 92 488
             C 92 512, 98 532, 102 546
             L 258 546
             C 262 532, 268 512, 268 488
             C 268 434, 242 390, 242 358
             C 242 328, 260 302, 256 266
             C 252 234, 222 214, 222 190 Z"
          fill="url(#terracottaBody)"
        />

        {/* Embossed MOTALE Wordmark */}
        <line
          x1="166"
          y1="426"
          x2="194"
          y2="426"
          stroke="#D8C4A5"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <text
          x="180"
          y="450"
          textAnchor="middle"
          fill="#E09B7E"
          fillOpacity="0.72"
          fontFamily="Georgia, serif"
          fontSize="16"
          letterSpacing="5"
        >
          MOTALE
        </text>

        {/* Stainless Steel Base */}
        <path
          d="M 102 546 L 258 546 C 254 574, 244 594, 228 600 L 132 600 C 116 594, 106 574, 102 546 Z"
          fill="url(#steelBase)"
        />
      </svg>

      {reason ? <span className="sr-only">{reason}</span> : null}
    </div>
  );
}
