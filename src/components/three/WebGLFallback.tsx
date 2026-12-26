'use client';

import React from 'react';
import type { SectionId } from '@/data/motale';

interface WebGLFallbackProps {
  activeSection: SectionId;
  reason?: string;
}

/**
 * Graceful high-craft editorial SVG fallback when WebGL is unavailable or fails.
 */
export function WebGLFallback({ activeSection, reason }: WebGLFallbackProps) {
  const rotationMap: Record<SectionId, number> = {
    hero: 0,
    'the-form': -4,
    'the-handle': 3,
    'the-texture': -2,
    'the-neck': 2,
    'the-steel-base': -8,
    'the-experience': 0,
  };
  const tilt = rotationMap[activeSection] ?? 0;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center select-none"
      role="img"
      aria-label="MOTALE Sculptural Form 1 Litre Terracotta Bottle"
    >
      <svg
        viewBox="0 0 360 640"
        className="h-[68vh] w-auto transition-transform duration-700 ease-out drop-shadow-[0_28px_42px_rgba(48,37,31,0.22)]"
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

        {/* Integrated Ergonomic Loop Handle */}
        <path
          d="M 142 126 C 134 72, 154 54, 180 54 C 206 54, 226 72, 218 126"
          fill="none"
          stroke="#9B4D33"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Leak-Resistant Cap */}
        <rect x="135" y="114" width="90" height="44" rx="14" fill="url(#terracottaBody)" />

        {/* Metallic Sealing Ring */}
        <rect x="134" y="156" width="92" height="14" rx="5" fill="url(#steelBase)" />

        {/* Sculptural Organic Hourglass Body */}
        <path
          d="M 138 170
             C 138 194, 108 214, 104 246
             C 100 282, 118 308, 118 338
             C 118 370, 92 414, 92 468
             C 92 492, 98 512, 102 526
             L 258 526
             C 262 512, 268 492, 268 468
             C 268 414, 242 370, 242 338
             C 242 308, 260 282, 256 246
             C 252 214, 222 194, 222 170 Z"
          fill="url(#terracottaBody)"
        />

        {/* Embossed MOTALE Wordmark */}
        <line
          x1="166"
          y1="406"
          x2="194"
          y2="406"
          stroke="#D8C4A5"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <text
          x="180"
          y="430"
          textAnchor="middle"
          fill="#E09B7E"
          fillOpacity="0.65"
          fontFamily="Georgia, serif"
          fontSize="16"
          letterSpacing="5"
        >
          MOTALE
        </text>

        {/* Stainless Steel Base */}
        <path
          d="M 102 526 L 258 526 C 254 554, 244 574, 228 580 L 132 580 C 116 574, 106 554, 102 526 Z"
          fill="url(#steelBase)"
        />
      </svg>

      {reason ? (
        <span className="sr-only">{reason}</span>
      ) : null}
    </div>
  );
}
