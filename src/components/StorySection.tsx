'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowDown, Layers, Rotate3d } from 'lucide-react';
import {
  FORM_ANGLE_VIEWS,
  MATERIAL_SWATCHES,
  type FormAngleView,
  type StoryKeyframe,
} from '@/data/motale';

interface StorySectionProps {
  keyframe: StoryKeyframe;
  isHero?: boolean;
  onScrollNext?: () => void;
  onToggleInspect?: () => void;
  activeFormAngle?: FormAngleView['id'];
  onSelectFormAngle?: (angle: FormAngleView) => void;
  manualExplode?: boolean;
  onToggleExplode?: () => void;
}

export function StorySection({
  keyframe,
  isHero = false,
  onScrollNext,
  onToggleInspect,
  activeFormAngle = 'front',
  onSelectFormAngle,
  manualExplode = false,
  onToggleExplode,
}: StorySectionProps) {
  // HERO SECTION — FULL SCREEN PRODUCT EXPERIENCE
  if (isHero) {
    return (
      <section
        id="hero"
        data-story-section="hero"
        className="relative flex min-h-[100svh] w-full flex-col justify-between pt-[45svh] pb-7 lg:pt-24 lg:pb-9"
      >
        <div className="motale-frame my-auto grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-6 lg:gap-4">
          {/* Left Column: Brand Identity & Editorial Philosophy */}
          <div
            data-col="left"
            className="hero-animate-left lg:col-span-4 space-y-4 sm:space-y-5"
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
                Rooted in Earth · Made for Today
              </p>
            </div>

            <div className="space-y-2">
              <h1 className="font-editorial text-5xl sm:text-7xl xl:text-[5.5rem] tracking-[0.12em] font-medium leading-[0.92]">
                MOTALE
              </h1>
              <p
                className="font-display italic text-2xl sm:text-3xl xl:text-[2.15rem] leading-tight"
                style={{ color: 'var(--motale-fg)' }}
              >
                Every Bottle Has a Story.
              </p>
            </div>

            <p
              className="max-w-md text-sm sm:text-[15px] leading-relaxed font-normal"
              style={{ color: 'var(--motale-muted)' }}
            >
              {keyframe.paragraphs[0]}
            </p>

            {/* Etymology micro-bar */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-current/15 pt-3.5 text-[11px] tracking-[0.18em] uppercase">
              <span>
                <strong className="font-semibold">MOTA</strong> — Matka
              </span>
              <span className="opacity-35">/</span>
              <span>
                <strong className="font-semibold">TALE</strong> — Story
              </span>
            </div>
          </div>

          {/* Center Bottle Safe Zone (4 columns strictly reserved for colossal 3D hero bottle) */}
          <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

          {/* Right Column: Signature Collection Specifications */}
          <div
            data-col="right"
            className="hero-animate-right lg:col-span-4 lg:ml-auto lg:text-right space-y-4 max-w-sm"
          >
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.28em] font-semibold">
                SCULPTURAL FORM
              </p>
              <p
                className="text-[11px] uppercase tracking-[0.24em] font-medium"
                style={{ color: 'var(--motale-accent)' }}
              >
                01 / SIGNATURE COLLECTION
              </p>
            </div>

            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 border-y border-current/14 py-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] opacity-60">
                  Volume
                </p>
                <p className="font-editorial text-xl sm:text-2xl font-medium">
                  1 LITRE
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] opacity-60">
                  Surface Direction
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-[0.16em] font-medium">
                  TERRACOTTA INSPIRED
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] opacity-60">
                  Foundation
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-[0.16em] font-medium">
                  STAINLESS STEEL BASE
                </p>
              </div>
            </div>

            <p
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: 'var(--motale-muted)' }}
            >
              Hourglass balance, an integrated ergonomic loop handle, and a warm
              mineral exterior shaped for modern daily life.
            </p>
          </div>
        </div>

        {/* Bottom Interactive Cues */}
        <div className="motale-frame relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4">
          <button
            type="button"
            onClick={onToggleInspect}
            className="pointer-events-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-medium opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <Rotate3d className="h-4 w-4" style={{ color: 'var(--motale-accent)' }} />
            <span>Explore the Design.</span>
          </button>

          <button
            type="button"
            onClick={onScrollNext}
            className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full border border-current/25 px-5 py-2.5 text-[11px] uppercase tracking-[0.24em] font-medium transition-all hover:border-current/60 cursor-pointer"
          >
            <span>Scroll to Discover.</span>
            <ArrowDown className="h-3.5 w-3.5 animate-scroll-cue" />
          </button>
        </div>
      </section>
    );
  }

  const selectedFormView =
    FORM_ANGLE_VIEWS.find((v) => v.id === activeFormAngle) ?? FORM_ANGLE_VIEWS[0];

  // STORYTELLING SECTIONS 01 TO 06 — DISTINCT EDITORIAL COMPOSITIONS
  return (
    <section
      id={keyframe.id}
      data-story-section={keyframe.id}
      className="relative flex min-h-[100svh] w-full flex-col justify-start pt-[45svh] pb-14 lg:justify-center lg:py-24"
    >
      <div className="motale-frame grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-8 lg:gap-4">
        {/* LEFT EDITORIAL COLUMN */}
        <div
          data-col="left"
          className="lg:col-span-4 space-y-4 lg:space-y-5 border-t border-current/15 pt-5 lg:border-0 lg:pt-0"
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

          <h2 className="font-editorial text-3xl sm:text-5xl xl:text-[3.6rem] font-medium leading-[1.03] tracking-[-0.01em]">
            {keyframe.headline}
          </h2>

          <p className="text-base sm:text-lg leading-relaxed font-normal opacity-95">
            {keyframe.lead}
          </p>

          <div
            className="space-y-3 text-sm sm:text-[15px] leading-relaxed"
            style={{ color: 'var(--motale-muted)' }}
          >
            {keyframe.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {keyframe.calloutBadge?.side === 'left' ? (
            <div className="hidden lg:inline-flex items-center gap-3 pt-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--motale-accent)' }}
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] font-semibold">
                  {keyframe.calloutBadge.title}
                </p>
                <p className="text-xs" style={{ color: 'var(--motale-muted)' }}>
                  {keyframe.calloutBadge.subtitle}
                </p>
              </div>
              <span className="ml-2 h-px w-12 bg-current/25" />
            </div>
          ) : null}
        </div>

        {/* CENTER BOTTLE SAFE LANE */}
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

        {/* RIGHT COLUMN — SPECIALIZED PER SECTION FOR VISUAL VARIETY */}
        <div
          data-col="right"
          className="lg:col-span-4 lg:ml-auto w-full max-w-md space-y-5"
        >
          {/* SECTION 01 (THE IDEA): 3 Structured Heritage Topics */}
          {keyframe.id === 'the-idea' && keyframe.topics ? (
            <div className="space-y-4 border-t border-current/20 pt-4">
              <p
                className="text-[10px] uppercase tracking-[0.26em] font-semibold"
                style={{ color: 'var(--motale-accent)' }}
              >
                {keyframe.rightLabel}
              </p>
              <div className="divide-y divide-current/14">
                {keyframe.topics.map((topic) => (
                  <div key={topic.index} className="py-3.5 first:pt-1 space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className="text-[10px] tracking-[0.2em] font-semibold"
                        style={{ color: 'var(--motale-accent)' }}
                      >
                        {topic.index}
                      </span>
                      <h3 className="text-sm font-medium tracking-wide">
                        {topic.title}
                      </h3>
                    </div>
                    <p
                      className="text-xs sm:text-[13px] leading-relaxed pl-7"
                      style={{ color: 'var(--motale-muted)' }}
                    >
                      {topic.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* SECTION 02 (THE FORM): Interactive Front / Side / Rear View Switcher */}
          {keyframe.id === 'the-form' ? (
            <div className="pointer-events-auto space-y-4 border border-current/15 bg-current/[0.03] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p
                  className="text-[10px] uppercase tracking-[0.26em] font-semibold"
                  style={{ color: 'var(--motale-accent)' }}
                >
                  Orthographic Studies
                </p>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-65">
                  {selectedFormView.elevation}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 border border-current/15 p-1">
                {FORM_ANGLE_VIEWS.map((view) => {
                  const active = view.id === activeFormAngle;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => onSelectFormAngle?.(view)}
                      className={`py-2 px-2 text-[10px] uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#A65337] text-[#F4EFE5]'
                          : 'hover:bg-current/8 opacity-75'
                      }`}
                    >
                      {view.label.replace(' View', '')}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-5 relative aspect-[4/5] overflow-hidden border border-current/12 bg-[#EAE1D2]">
                  <Image
                    src={selectedFormView.image}
                    alt={`MOTALE ${selectedFormView.label}`}
                    width={500}
                    height={625}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-7 space-y-2">
                  <p className="font-editorial text-xl font-medium">
                    {selectedFormView.label}
                  </p>
                  <p className="text-xs leading-relaxed opacity-85">
                    {selectedFormView.caption}
                  </p>
                  <p
                    className="text-[11px] leading-relaxed"
                    style={{ color: 'var(--motale-muted)' }}
                  >
                    {selectedFormView.notes}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* SECTION 03 (THE HANDLE): Ergonomic Macro Plate & Carry Considerations */}
          {keyframe.id === 'the-handle' ? (
            <div className="space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-current/15">
                <Image
                  src="/images/showcase/detail-handle.png"
                  alt="MOTALE integrated ergonomic loop handle close-up"
                  width={700}
                  height={438}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-current/15 pt-4 text-left">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] opacity-60">
                    Cap Integration
                  </p>
                  <p className="mt-1 text-xs leading-relaxed">
                    Fillet-anchored directly into the screw-cap crown for zero rattle.
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] opacity-60">
                    Portability
                  </p>
                  <p className="mt-1 text-xs leading-relaxed">
                    Natural two-finger arch clearance balanced over the bottle’s axis.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* SECTION 04 (THE MATERIAL): Macro Clay Texture + Earth Colour Swatches */}
          {keyframe.id === 'the-material' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[4/3] overflow-hidden border border-[#F4EFE5]/20">
                  <Image
                    src="/images/showcase/detail-texture.png"
                    alt="Macro detail of MOTALE terracotta-inspired mineral texture"
                    width={600}
                    height={450}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden border border-[#F4EFE5]/20">
                  <Image
                    src="/images/showcase/detail-emboss.png"
                    alt="Macro detail of embossed MOTALE branding"
                    width={800}
                    height={450}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Colour Palette Swatches */}
              <div className="border-t border-[#F4EFE5]/20 pt-3.5 space-y-2.5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D8C4A5]">
                  Material & Colour Direction
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {MATERIAL_SWATCHES.map((swatch) => (
                    <div key={swatch.name} className="space-y-1">
                      <div
                        className="h-7 w-full border border-[#F4EFE5]/25"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="text-[10px] font-medium tracking-wide">
                        {swatch.name}
                      </p>
                      <p className="text-[9px] opacity-70">{swatch.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {/* SECTION 05 (THE NECK & CLOSURE): Exploded View Toggle + Anatomical Breakdown */}
          {keyframe.id === 'the-neck' && keyframe.closureParts ? (
            <div className="pointer-events-auto space-y-4 border border-[#F4EFE5]/18 bg-[#252321]/35 p-4 sm:p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3 border-b border-[#F4EFE5]/15 pb-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#D8C4A5] font-semibold">
                    Closure Anatomy
                  </p>
                  <p className="text-xs opacity-80">
                    Technical exploded-view assembly
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleExplode}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C4A5]/45 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F4EFE5] hover:bg-[#D8C4A5] hover:text-[#252321] transition-colors cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{manualExplode ? 'Assemble' : 'Toggle Explode'}</span>
                </button>
              </div>

              <div className="space-y-3">
                {keyframe.closureParts.map((part) => (
                  <div
                    key={part.code}
                    className="flex items-start gap-3 border-b border-[#F4EFE5]/10 pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="text-[10px] tracking-[0.2em] text-[#D8C4A5] font-semibold pt-0.5">
                      {part.code}
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] font-medium">
                        {part.name}
                      </p>
                      <p className="text-xs opacity-75 leading-relaxed mt-0.5">
                        {part.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* SECTION 06 (THE STAINLESS STEEL BASE): Underside Studio Plate + Structural Note */}
          {keyframe.id === 'the-steel-base' ? (
            <div className="space-y-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#F4EFE5]/18">
                <Image
                  src="/images/showcase/detail-base.png"
                  alt="Underside view of MOTALE brushed stainless steel base"
                  width={800}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-[#F4EFE5]/18 pt-3.5 space-y-2">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D8C4A5] font-semibold">
                  {keyframe.rightLabel}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                  Brushed stainless steel protects the lower silhouette from hard
                  everyday contact while framing the warm matte body in cool
                  metallic contrast.
                </p>
                <p className="text-[11px] leading-relaxed text-[#D8C4A5]/85">
                  Engineering Note: Sealing integrity is governed by the complete
                  vessel construction and tested closure joints rather than the
                  protective base alone.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
