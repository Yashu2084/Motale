'use client';

import React from 'react';
import { DESIGN_INTENTIONS, PRODUCT_SPECS } from '@/data/motale';

export function SpecsSection() {
  return (
    <section
      id="specifications"
      className="relative z-20 bg-[#F4EFE5] text-[#30251F] border-t border-[#30251F]/10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#30251F]/12">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#A65337] font-medium">
              Technical Specifications
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.08]">
              Honest Material Architecture.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:flex lg:items-end lg:justify-end">
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#6B594E]">
              Every proportion of the MOTALE Sculptural Form is engineered around
              tactile clay heritage, everyday durability, and unhurried transparency.
            </p>
          </div>
        </div>

        {/* Specifications Table Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#30251F]/12">
          {PRODUCT_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="flex flex-col justify-between gap-4 border-b md:border-r border-[#30251F]/10 p-6 sm:p-8 last:border-r-0"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#A65337] font-semibold">
                    {spec.label}
                  </span>
                  {spec.status === 'design-intention' ? (
                    <span className="border border-[#4A503A]/35 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#4A503A]">
                      Design Intention
                    </span>
                  ) : null}
                </div>
                <h3 className="font-editorial text-2xl sm:text-[1.7rem] font-medium text-[#30251F]">
                  {spec.value}
                </h3>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#6B594E]">
                {spec.note}
              </p>
            </div>
          ))}
        </div>

        {/* Transparent Design Intentions Notice */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#EAE1D2] p-6 sm:p-10 border border-[#30251F]/10">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#A65337] font-semibold">
              Pre-Production Transparency
            </p>
            <h3 className="font-editorial text-2xl font-medium">
              Design Intentions Pending Verification
            </h3>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {DESIGN_INTENTIONS.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#30251F]">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed text-[#5D4C42]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
