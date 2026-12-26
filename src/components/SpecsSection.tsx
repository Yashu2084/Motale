'use client';

import React from 'react';
import Image from 'next/image';
import { DESIGN_INTENTIONS, PRODUCT_SPECS } from '@/data/motale';

export function SpecsSection() {
  return (
    <section
      id="specifications"
      className="relative z-20 bg-[#F4EFE5] text-[#30251F] border-t border-[#30251F]/12 py-24 sm:py-32"
    >
      <div className="motale-frame space-y-14">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#30251F]/14">
          <div className="lg:col-span-6 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#A65337] font-medium">
              08 / Product Specifications
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-medium leading-[1.04]">
              Honest Material Architecture.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:flex lg:items-end lg:justify-end">
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#5E4D42] lg:text-right">
              A clear, unembellished technical monograph of the MOTALE
              Sculptural Form. Approved design characteristics are stated plainly;
              manufacturing tolerances and lab certifications remain open until
              production testing concludes.
            </p>
          </div>
        </div>

        {/* Split Monograph: Architectural Elevation + Structured Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Studio Elevation Key */}
          <div className="lg:col-span-4 space-y-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#30251F]/12 bg-[#EAE1D2]">
              <Image
                src="/images/showcase/form-front.png"
                alt="MOTALE Sculptural Form front studio specification view"
                width={1000}
                height={1250}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between bg-[#F4EFE5]/90 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
                <span>Sculptural Form</span>
                <span className="text-[#A65337] font-semibold">1 Litre</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#6B594E]">
              Authoritative silhouette proportions: integrated loop cap, narrow
              threaded neck, brushed metallic collar, hourglass textured vessel,
              and protective stainless steel base.
            </p>
          </div>

          {/* Right Specifications Table */}
          <div className="lg:col-span-8">
            <div className="border-t border-[#30251F]/20">
              {PRODUCT_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 border-b border-[#30251F]/12 py-5 sm:py-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-center justify-between sm:block gap-2">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#A65337] font-semibold">
                      {spec.label}
                    </span>
                    {spec.status === 'pending-testing' ? (
                      <span className="sm:mt-1.5 inline-block border border-[#4A503A]/40 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#4A503A]">
                        Pending Validation
                      </span>
                    ) : null}
                  </div>
                  <div className="sm:col-span-8 space-y-1.5">
                    <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-[#30251F] leading-snug">
                      {spec.value}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#5E4D42]">
                      {spec.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Transparent Pre-Production Verification Band */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#EAE1D2] p-6 sm:p-8 border border-[#30251F]/12">
              {DESIGN_INTENTIONS.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#A65337]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#4E3E35]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
