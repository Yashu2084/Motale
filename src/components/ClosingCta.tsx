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
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-start pt-[45svh] pb-16 lg:justify-center lg:py-24"
    >
      <div className="motale-frame grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-8 lg:gap-4">
        {/* Left Final Reveal Headline & Identity */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[#A65337]" />
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#A65337] font-medium">
              10 / Final Product Reveal
            </p>
          </div>
          <h2 className="font-editorial text-4xl sm:text-6xl xl:text-[4.25rem] font-medium leading-[1.01] text-[#30251F]">
            Every Bottle Has a Story.
          </h2>
          <p className="font-display italic text-2xl text-[#635348]">
            Rooted in Earth. Made for Today.
          </p>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5E4D42]">
            A contemporary 1 Litre Indian lifestyle bottle uniting sculptural
            matka proportions, tactile earthen warmth, and quiet everyday poise.
          </p>
        </div>

        {/* Center Safe Space for Live 3D Bottle */}
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

        {/* Right Product Summary & Actions */}
        <div className="lg:col-span-4 lg:ml-auto flex flex-col items-start lg:items-end gap-5 max-w-sm">
          <div className="w-full space-y-3 border-y border-[#30251F]/14 py-4 lg:text-right">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#A65337] font-semibold">
                Product
              </p>
              <p className="font-editorial text-2xl font-medium text-[#30251F]">
                MOTALE Sculptural Form
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B594E]">
                  Capacity
                </p>
                <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#30251F]">
                  1 Litre
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B594E]">
                  Highlights
                </p>
                <p className="text-xs uppercase tracking-[0.16em] font-medium text-[#30251F]">
                  Loop Cap · Steel Base
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#6B594E]">
              Terracotta-inspired textured finish · Precision metallic sealing
              ring · Integrated ergonomic loop.
            </p>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center lg:justify-end gap-3">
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
              className="inline-flex items-center gap-2 rounded-full border border-[#30251F]/25 bg-[#F4EFE5]/85 backdrop-blur-sm px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-[#30251F] transition-all hover:border-[#30251F] cursor-pointer"
            >
              <Rotate3d className="h-4 w-4" />
              <span>{freeInspect ? 'Exit 360° Inspect' : 'Explore 360°'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
