'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PHILOSOPHY_CHAPTERS } from '@/data/motale';

interface PhilosophySectionProps {
  reducedMotion: boolean;
}

export function PhilosophySection({ reducedMotion }: PhilosophySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const container = sectionRef.current;
        if (!track || !container) return;

        const getScrollDist = () =>
          Math.max(0, track.scrollWidth - container.clientWidth);

        gsap.to(track, {
          x: () => -getScrollDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 0.75,
            start: 'top top',
            end: () => `+=${Math.max(900, getScrollDist())}`,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative z-20 overflow-hidden bg-[#30251F] text-[#F4EFE5] border-t border-[#F4EFE5]/10"
    >
      {/* Desktop Horizontal Storytelling Track; Clean Vertical Editorial Stack on Mobile/Tablet */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row lg:w-max lg:min-h-[100svh] lg:items-center"
      >
        {/* Intro Editorial Manifesto Panel */}
        <div className="w-full lg:w-[54vw] xl:w-[46vw] shrink-0 px-6 py-20 sm:px-10 lg:px-16 space-y-6">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[#D8C4A5]" />
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#D8C4A5] font-medium">
              09 / The MOTALE Philosophy
            </p>
          </div>

          <h2 className="font-editorial text-5xl sm:text-6xl xl:text-[5rem] font-medium leading-[0.98]">
            Objects Should Have Character.
          </h2>

          <p className="font-display italic text-2xl sm:text-3xl text-[#D8C4A5]">
            Rooted in Earth. Made for Today.
          </p>

          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#E3D6C6]">
            Indian everyday life has always held deep beauty in utilitarian
            objects — earthen vessels cooled by shade, brass shaped for touch,
            stone carved to last decades. MOTALE carries that quiet permanence
            into a contemporary bottle.
          </p>

          <p className="hidden lg:block text-[10px] uppercase tracking-[0.26em] text-[#D8C4A5]/70 pt-4">
            Continue scrolling to move across the editorial chapters →
          </p>
        </div>

        {/* Horizontal Storytelling Chapters */}
        {PHILOSOPHY_CHAPTERS.map((chapter) => (
          <article
            key={chapter.number}
            className="w-full lg:w-[76vw] xl:w-[68vw] shrink-0 border-t lg:border-t-0 lg:border-l border-[#F4EFE5]/12 px-6 py-16 sm:px-10 lg:px-14 lg:py-20"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="md:col-span-7 relative aspect-[15/11] w-full overflow-hidden border border-[#F4EFE5]/15 bg-[#252321]">
                <Image
                  src={chapter.image}
                  alt={chapter.caption}
                  width={1500}
                  height={1100}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-3 text-[#D8C4A5]">
                  <span className="font-editorial italic text-2xl">
                    {chapter.number}.
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.26em] font-semibold">
                    {chapter.tag}
                  </span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl font-medium leading-[1.08]">
                  {chapter.title}
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#DED1C0]">
                  {chapter.body}
                </p>

                <p className="border-t border-[#F4EFE5]/14 pt-3 text-[11px] italic text-[#D8C4A5]/80">
                  {chapter.caption}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
