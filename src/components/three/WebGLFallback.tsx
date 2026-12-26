'use client';

import React from 'react';
import type { SectionId } from '@/data/motale';

interface WebGLFallbackProps {
  activeSection: SectionId;
  manualExplode?: boolean;
  reason?: string;
}

/**
 * Editorial SVG fallback matching the tall sculptural MOTALE Terracotta Bottle Showcase.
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
    'the-handle': 3,
    'the-material': -2,
    'the-neck': 2,
    'the-steel-base': -8,
  };
  const tilt = rotationMap[activeSection] ?? 0;
  const isExploded = activeSection === 'the-neck' || manualExplode;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center select-none"
      role="img"
      aria-label="MOTALE Sculptural Form Terracotta Bottle"
    >
      <svg
        viewBox="0 0 320 720"
        className="h-[80vh] w-auto transition-transform duration-700 ease-out drop-shadow-[0_28px_42px_rgba(48,37,31,0.22)]"
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        <defs>
          <linearGradient id="terracottaBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93401F" />
            <stop offset="32%" stopColor="#C96839" />
            <stop offset="68%" stopColor="#BD5B30" />
            <stop offset="100%" stopColor="#85381A" />
          </linearGradient>
          <linearGradient id="steelBase" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8E9193" />
            <stop offset="35%" stopColor="#E6E8E5" />
            <stop offset="65%" stopColor="#C2C5C3" />
            <stop offset="100%" stopColor="#7C7F81" />
          </linearGradient>
        </defs>

        {/* Thick Terracotta Cap + Asymmetric Sculpted Open Loop Handle */}
        <g
          className="transition-transform duration-700 ease-out"
          style={{
            transform: isExploded ? 'translateY(-36px)' : 'translateY(0px)',
          }}
        >
          <path
            d="M 105 112 C 102 88, 134 62, 180 46 C 206 37, 218 56, 215 86 L 213 114 Z
               M 128 102 C 130 90, 154 75, 184 68 C 196 65, 199 77, 197 96 C 196 102, 190 104, 178 104 C 158 104, 136 104, 128 102 Z"
            fill="url(#terracottaBody)"
            fillRule="evenodd"
          />
          <rect
            x="104"
            y="104"
            width="112"
            height="42"
            rx="8"
            fill="url(#terracottaBody)"
          />
        </g>

        {/* Silicone Gasket */}
        <rect
          x="110"
          y="144"
          width="100"
          height="7"
          rx="3"
          fill="#252321"
          className="transition-transform duration-700 ease-out"
          style={{
            transform: isExploded ? 'translateY(-18px)' : 'translateY(0px)',
            opacity: isExploded ? 1 : 0,
          }}
        />

        {/* Thin Metallic Stainless-Steel Ring */}
        <rect
          x="104"
          y="146"
          width="112"
          height="9"
          rx="4"
          fill="url(#steelBase)"
          className="transition-transform duration-700 ease-out"
          style={{
            transform: isExploded ? 'translateY(-8px)' : 'translateY(0px)',
          }}
        />

        {/* Tall Sculptural Hourglass Body */}
        <path
          d="M 107 155
             C 103 190, 74 235, 74 285
             C 74 345, 86 385, 86 435
             C 86 485, 68 535, 70 595
             C 71 620, 78 640, 82 652
             L 238 652
             C 242 640, 249 620, 250 595
             C 252 535, 234 485, 234 435
             C 234 385, 246 345, 246 285
             C 246 235, 217 190, 213 155 Z"
          fill="url(#terracottaBody)"
        />

        {/* Flowing Sculptural Contour Lines */}
        <path
          d="M 96 290 C 122 365, 148 475, 178 645"
          fill="none"
          stroke="#7A3217"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <path
          d="M 138 645 C 146 530, 178 445, 238 410"
          fill="none"
          stroke="#7A3217"
          strokeOpacity="0.42"
          strokeWidth="2"
        />

        {/* Triple-Arch Emblem + MOTALE Logo on Upper Chest */}
        <g stroke="#2B1B13" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path d="M 148 274 L 148 264 A 12 12 0 0 1 172 264 L 172 274" />
          <path d="M 152 274 L 152 265 A 8 8 0 0 1 168 265 L 168 274" />
          <path d="M 156 274 L 156 266 A 4 4 0 0 1 164 266 L 164 274" />
        </g>
        <text
          x="160"
          y="294"
          textAnchor="middle"
          fill="#2B1B13"
          fontFamily="sans-serif"
          fontSize="13"
          fontWeight="500"
          letterSpacing="5"
        >
          MOTALE
        </text>

        {/* Sleek Brushed Stainless-Steel Bottom Base */}
        <path
          d="M 82 652 L 238 652 C 235 670, 227 683, 214 686 L 106 686 C 93 683, 85 670, 82 652 Z"
          fill="url(#steelBase)"
        />
      </svg>

      {reason ? <span className="sr-only">{reason}</span> : null}
    </div>
  );
}
