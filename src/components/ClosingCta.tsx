'use client';

import React from 'react';
import { ArrowUpRight, Rotate3d } from 'lucide-react';

interface ClosingCtaProps {
  onOpenDiscover: () => void;
  onExploreDesign: () => void;
  freeInspect: boolean;
}

export function ClosingCta({
  onOpenDiscover,
  onExploreDesign,
  freeInspect,
}: ClosingCtaProps) {
  return (
    <section
      id="closing-cta"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-start pt-[52svh] pb-16 lg:justify-center lg:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 lg:items-center gap-8">
        {/* Left Closing Headline */}
        <div className="lg:col-span-4 max-w-md space-y-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#A65337] font-medium">
            MOTALE · Sculptural Form
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl font-medium leading-[1.03] text-[#30251F]">
            Carry a Story. Every Day.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#6B594E]">
            Meet the new expression of everyday hydration.
          </p>
        </div>

        {/* Center Safe Space for 3D Bottle */}
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

        {/* Right Action Stack */}
        <div className="lg:col-span-4 lg:ml-auto flex flex-col items-start lg:items-end gap-4 max-w-xs">
          <p className="text-xs uppercase tracking-[0.22em] text-[#6B594E] lg:text-right">
            First Edition · 1 Litre Terracotta Vessel
          </p>

          <div className="pointer-events-auto flex flex-wrap items-center lg:justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenDiscover}
              className="inline-flex items-center gap-2 rounded-full bg-[#A65337] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-[#F4EFE5] transition-all hover:bg-[#8E432C] cursor-pointer"
            >
              <span>Discover MOTALE</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onExploreDesign}
              className="inline-flex items-center gap-2 rounded-full border border-[#30251F]/25 bg-[#F4EFE5]/80 backdrop-blur-sm px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-[#30251F] transition-all hover:border-[#30251F] cursor-pointer"
            >
              <Rotate3d className="h-4 w-4" />
              <span>{freeInspect ? 'Exit 360° Inspect' : 'Explore the Design'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
