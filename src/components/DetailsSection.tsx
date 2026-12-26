'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import { PRODUCT_DETAILS_GRID, type DetailFrame } from '@/data/motale';

export function DetailsSection() {
  const [activeDetail, setActiveDetail] = useState<DetailFrame | null>(null);

  return (
    <section
      id="the-details"
      className="relative z-20 bg-[#EFE6D7] text-[#30251F] border-t border-[#30251F]/12 py-24 sm:py-32"
    >
      <div className="motale-frame space-y-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#30251F]/15">
          <div className="lg:col-span-6 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#A65337] font-medium">
              07 / The Details
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-medium leading-[1.03]">
              Good Design Lives in the Details.
            </h2>
          </div>

          <div className="lg:col-span-6 lg:flex lg:flex-col lg:justify-end lg:items-end space-y-3">
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#5E4D42] lg:text-right">
              Every junction on the MOTALE Sculptural Form — from the filleted
              loop handle to the brushed sealing ring and recessed steel foot —
              is resolved with quiet architectural precision.
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#A65337]">
              Select any study to inspect full studio plate
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {PRODUCT_DETAILS_GRID.map((item) => (
            <article
              key={item.id}
              className={`group flex flex-col justify-between ${item.spanClass}`}
            >
              <button
                type="button"
                data-cursor="explore"
                onClick={() => setActiveDetail(item)}
                className={`relative w-full overflow-hidden border border-[#30251F]/12 bg-[#DFD2BE] text-left cursor-pointer ${item.aspectClass} lg:h-full lg:min-h-[280px]`}
              >
                <div className="clip-reveal-media relative h-full w-full">
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Subtle Editorial Index Tag */}
                <span className="absolute top-4 left-4 bg-[#F4EFE5]/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] font-semibold text-[#30251F] backdrop-blur-sm">
                  {item.index} · {item.title}
                </span>

                <span className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#30251F]/85 text-[#F4EFE5] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#30251F]/12 pb-3.5">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A65337] font-medium">
                    {item.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#5E4D42]">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Studio Plate Lightbox */}
      {activeDetail ? (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveDetail(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252321]/80 backdrop-blur-md p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#F4EFE5] text-[#30251F] border border-[#30251F]/20 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setActiveDetail(null)}
              aria-label="Close detail preview"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EFE5]/90 border border-[#30251F]/20 text-[#30251F] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="md:col-span-7 relative aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#DFD2BE]">
              <Image
                src={activeDetail.image}
                alt={activeDetail.title}
                width={1400}
                height={1050}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="md:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#A65337] font-semibold">
                  Detail Study {activeDetail.index}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl font-medium">
                  {activeDetail.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[#6B594E]">
                  {activeDetail.subtitle}
                </p>
                <p className="pt-2 text-sm leading-relaxed text-[#5E4D42]">
                  {activeDetail.description}
                </p>
              </div>
              <p className="border-t border-[#30251F]/12 pt-4 text-[10px] uppercase tracking-[0.22em] text-[#6B594E]">
                MOTALE Sculptural Form · 1 Litre Edition
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
