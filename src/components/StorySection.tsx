'use client';

import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { StoryKeyframe } from '@/data/motale';

interface StorySectionProps {
  keyframe: StoryKeyframe;
  isHero?: boolean;
  onScrollNext?: () => void;
}

export function StorySection({
  keyframe,
  isHero = false,
  onScrollNext,
}: StorySectionProps) {
  if (isHero) {
    return (
      <section
        id="hero"
        data-story-section="hero"
        className="relative flex min-h-[100svh] w-full flex-col justify-between px-5 pt-[52svh] pb-8 sm:px-8 lg:pt-24 lg:px-12"
      >
        {/* Desktop 3-column non-overlapping framing; Mobile top-bottle / bottom-copy layout */}
        <div className="mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 lg:items-center gap-4 lg:gap-6">
          {/* Left Column: Brand Philosophy */}
          <div
            data-col="left"
            className="hero-animate-left lg:col-span-4 max-w-sm space-y-3 sm:space-y-4"
          >
            <p
              className="text-[11px] uppercase tracking-[0.28em] font-medium"
              style={{ color: 'var(--motale-accent)' }}
            >
              Rooted in Earth · Made for Today
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl tracking-[0.14em] font-medium leading-[0.95]">
              MOTALE
            </h1>
            <p
              className="font-editorial italic text-xl sm:text-2xl leading-snug"
              style={{ color: 'var(--motale-muted)' }}
            >
              Every Bottle Has a Story.
            </p>
          </div>

          {/* Center Bottle Safe Zone (40% width strictly clear) */}
          <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

          {/* Right Column: Edition Specs */}
          <div
            data-col="right"
            className="hero-animate-right lg:col-span-4 lg:ml-auto lg:text-right max-w-xs space-y-2.5"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] font-semibold">
              {keyframe.rightLabel}
            </p>
            <p
              className="text-xs uppercase tracking-[0.24em]"
              style={{ color: 'var(--motale-accent)' }}
            >
              1 LITRE
            </p>
            <p
              className="text-sm sm:text-base leading-relaxed font-light"
              style={{ color: 'var(--motale-muted)' }}
            >
              {keyframe.description}
            </p>
          </div>
        </div>

        {/* Bottom Scroll Prompt */}
        <div className="relative z-10 flex justify-center pt-4">
          <button
            type="button"
            onClick={onScrollNext}
            className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full border border-current/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.24em] font-medium transition-all hover:border-current/50 cursor-pointer"
          >
            <span>Scroll to Discover</span>
            <ArrowDown className="h-3.5 w-3.5 animate-scroll-cue" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id={keyframe.id}
      data-story-section={keyframe.id}
      className="relative flex min-h-[100svh] w-full flex-col justify-start pt-[52svh] pb-12 lg:justify-center lg:py-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 lg:items-center gap-6">
        {/* Left Editorial Column */}
        <div
          data-col="left"
          className="lg:col-span-4 max-w-md space-y-3.5 lg:space-y-4 border-t border-current/12 pt-5 lg:border-0 lg:pt-0"
        >
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-px w-8"
              style={{ backgroundColor: 'var(--motale-accent)' }}
            />
            <p
              className="text-[11px] uppercase tracking-[0.26em] font-medium"
              style={{ color: 'var(--motale-accent)' }}
            >
              {keyframe.sectionTag}
            </p>
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.06] tracking-[-0.01em]">
            {keyframe.headline}
          </h2>

          <p
            className="text-sm sm:text-base leading-relaxed font-light max-w-sm"
            style={{ color: 'var(--motale-muted)' }}
          >
            {keyframe.description}
          </p>

          {keyframe.calloutBadge?.side === 'left' ? (
            <div className="hidden lg:inline-flex items-center gap-3 pt-4">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--motale-accent)' }}
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] font-semibold">
                  {keyframe.calloutBadge.title}
                </p>
                <p
                  className="text-xs"
                  style={{ color: 'var(--motale-muted)' }}
                >
                  {keyframe.calloutBadge.subtitle}
                </p>
              </div>
              <span className="ml-2 h-px w-12 bg-current/25" />
            </div>
          ) : null}
        </div>

        {/* Center Safe Lane (bottle only — never overlapped by text) */}
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

        {/* Right Craftsmanship Column */}
        <div
          data-col="right"
          className="lg:col-span-4 lg:ml-auto lg:text-right max-w-xs space-y-2.5 hidden sm:block"
        >
          <p
            className="text-[10px] uppercase tracking-[0.28em] font-semibold"
            style={{ color: 'var(--motale-accent)' }}
          >
            {keyframe.label}
          </p>
          <p className="text-xs uppercase tracking-[0.22em] font-medium">
            {keyframe.rightLabel}
          </p>
          <p
            className="text-sm leading-relaxed font-light"
            style={{ color: 'var(--motale-muted)' }}
          >
            {keyframe.rightDetail}
          </p>

          {keyframe.calloutBadge?.side === 'right' ? (
            <div className="hidden lg:inline-flex items-center justify-end gap-3 pt-4">
              <span className="mr-2 h-px w-12 bg-current/25" />
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.24em] font-semibold">
                  {keyframe.calloutBadge.title}
                </p>
                <p
                  className="text-xs"
                  style={{ color: 'var(--motale-muted)' }}
                >
                  {keyframe.calloutBadge.subtitle}
                </p>
              </div>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--motale-accent)' }}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
