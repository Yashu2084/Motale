'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import { Rotate3d, X } from 'lucide-react';
import { STORY_KEYFRAMES, type SectionId } from '@/data/motale';
import type { ScrollState } from './three/MotaleBottle';
import { Navbar } from './Navbar';
import { StorySection } from './StorySection';
import { SpecsSection } from './SpecsSection';
import { ClosingCta } from './ClosingCta';
import { Footer, type LegalDocKey } from './Footer';
import { Modals, type ActiveModal } from './Modals';

const BottleCanvas = dynamic(
  () => import('./three/BottleCanvas').then((mod) => mod.BottleCanvas),
  {
    ssr: false,
    loading: () => null,
  }
);

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

const _cA = new THREE.Color();
const _cB = new THREE.Color();
const _cOut = new THREE.Color();

function lerpHex(hexA: string, hexB: string, t: number): string {
  _cA.set(hexA);
  _cB.set(hexB);
  _cOut.lerpColors(_cA, _cB, t);
  return `#${_cOut.getHexString()}`;
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getReducedMotionServerSnapshot = () => false;

export function MotaleExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [sceneReady, setSceneReady] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [freeInspect, setFreeInspect] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [inStoryTrack, setInStoryTrack] = useState(true);

  // Mutable shared ref read synchronously inside R3F useFrame (zero React re-renders per scroll frame)
  const scrollStateRef = useRef<ScrollState>({
    progress: 0,
    highlightPart: 'none',
    rotationY: STORY_KEYFRAMES[0].rotationY,
    tiltX: STORY_KEYFRAMES[0].tiltX,
    tiltZ: STORY_KEYFRAMES[0].tiltZ,
    bottleOffsetY: STORY_KEYFRAMES[0].bottleOffsetY,
    cameraPos: [...STORY_KEYFRAMES[0].cameraPos],
    cameraTarget: [...STORY_KEYFRAMES[0].cameraTarget],
    fov: STORY_KEYFRAMES[0].fov,
    keyIntensity: STORY_KEYFRAMES[0].keyIntensity,
    rimHex: STORY_KEYFRAMES[0].rimHex,
  });

  // Fallback timeout so loading curtain never blocks even on slow software WebGL
  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Smooth scroll navigation helper
  const navigateTo = useCallback(
    (target: string) => {
      setFreeInspect(false);
      const el = document.querySelector(target);
      if (!el) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el as HTMLElement, {
          duration: 1.25,
        });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  // Apply CSS custom properties smoothly to root stage
  const applyThemeColors = useCallback(
    (bgHex: string, textHex: string, mutedHex: string, accentHex: string) => {
      const root = stageRef.current;
      if (!root) return;
      root.style.setProperty('--motale-bg', bgHex);
      root.style.setProperty('--motale-fg', textHex);
      root.style.setProperty('--motale-muted', mutedHex);
      root.style.setProperty('--motale-accent', accentHex);
      root.style.backgroundColor = bgHex;
      root.style.color = textHex;
    },
    []
  );

  // Initialize Lenis + GSAP ScrollTrigger master choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // Hero Grand Reveal text entrance
      if (!reducedMotion) {
        gsap.fromTo(
          '.hero-animate-left',
          { opacity: 0, x: -28 },
          { opacity: 1, x: 0, duration: 1.05, ease: 'power3.out', delay: 0.15 }
        );
        gsap.fromTo(
          '.hero-animate-right',
          { opacity: 0, x: 28 },
          { opacity: 1, x: 0, duration: 1.05, ease: 'power3.out', delay: 0.25 }
        );
      }

      // Master Storyline ScrollTrigger (Hero -> Section F)
      ScrollTrigger.create({
        trigger: '#story-track',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.55,
        onUpdate: (self) => {
          const isMobile = window.innerWidth < 1024;
          const total = STORY_KEYFRAMES.length - 1;
          const scaled = Math.max(0, Math.min(total, self.progress * total));
          const i0 = Math.floor(scaled);
          const i1 = Math.min(total, i0 + 1);
          const localT = smoothstep(scaled - i0);

          const k0 = STORY_KEYFRAMES[i0];
          const k1 = STORY_KEYFRAMES[i1];

          const s = scrollStateRef.current;
          s.progress = self.progress;
          s.rotationY = THREE.MathUtils.lerp(k0.rotationY, k1.rotationY, localT);
          s.tiltX = THREE.MathUtils.lerp(k0.tiltX, k1.tiltX, localT);
          s.tiltZ = THREE.MathUtils.lerp(k0.tiltZ, k1.tiltZ, localT);

          // Mobile canvas occupies top 44svh, so bottle stays centered in its own upper stage (no vertical shift needed)
          const rawOffsetY = THREE.MathUtils.lerp(
            k0.bottleOffsetY,
            k1.bottleOffsetY,
            localT
          );
          s.bottleOffsetY = rawOffsetY;

          const zScale = isMobile ? 1.08 : 1;
          s.cameraPos[0] = THREE.MathUtils.lerp(
            k0.cameraPos[0],
            k1.cameraPos[0],
            localT
          );
          s.cameraPos[1] = THREE.MathUtils.lerp(
            k0.cameraPos[1],
            k1.cameraPos[1],
            localT
          );
          s.cameraPos[2] =
            THREE.MathUtils.lerp(k0.cameraPos[2], k1.cameraPos[2], localT) *
            zScale;

          s.cameraTarget[0] = THREE.MathUtils.lerp(
            k0.cameraTarget[0],
            k1.cameraTarget[0],
            localT
          );
          s.cameraTarget[1] = THREE.MathUtils.lerp(
            k0.cameraTarget[1],
            k1.cameraTarget[1],
            localT
          );
          s.cameraTarget[2] = THREE.MathUtils.lerp(
            k0.cameraTarget[2],
            k1.cameraTarget[2],
            localT
          );

          s.fov = THREE.MathUtils.lerp(k0.fov, k1.fov, localT);
          s.keyIntensity = THREE.MathUtils.lerp(
            k0.keyIntensity,
            k1.keyIntensity,
            localT
          );
          s.rimHex = lerpHex(k0.rimHex, k1.rimHex, localT);

          const nearestIdx = Math.round(scaled);
          const nearest = STORY_KEYFRAMES[nearestIdx];
          s.highlightPart = nearest.highlightPart;

          setActiveSection((prev) =>
            prev === nearest.id ? prev : nearest.id
          );

          applyThemeColors(
            lerpHex(k0.bgHex, k1.bgHex, localT),
            lerpHex(k0.textHex, k1.textHex, localT),
            lerpHex(k0.mutedHex, k1.mutedHex, localT),
            lerpHex(k0.accentHex, k1.accentHex, localT)
          );
        },
        onEnter: () => setInStoryTrack(true),
        onEnterBack: () => setInStoryTrack(true),
        onLeave: () => setInStoryTrack(false),
      });

      // Independent Left & Right Column Reveal Animations for Sections A..F
      if (!reducedMotion) {
        const storyEls = gsap.utils.toArray<HTMLElement>(
          '[data-story-section]:not(#hero)'
        );
        storyEls.forEach((sec) => {
          const leftCol = sec.querySelector('[data-col="left"]');
          const rightCol = sec.querySelector('[data-col="right"]');

          if (leftCol) {
            gsap.fromTo(
              leftCol,
              { opacity: 0, x: -34, y: 12 },
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.75,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 68%',
                  end: 'bottom 32%',
                  toggleActions: 'play reverse play reverse',
                },
              }
            );
          }

          if (rightCol) {
            gsap.fromTo(
              rightCol,
              { opacity: 0, x: 34, y: -10 },
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.75,
                delay: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 68%',
                  end: 'bottom 32%',
                  toggleActions: 'play reverse play reverse',
                },
              }
            );
          }
        });
      }

      // Closing CTA stage pose: warm ivory lighting & upright sculptural bottle
      const applyClosingPose = () => {
        const isMobile = window.innerWidth < 1024;
        const s = scrollStateRef.current;
        s.rotationY = Math.PI * 2 + 0.16;
        s.tiltX = 0;
        s.tiltZ = 0;
        s.bottleOffsetY = -0.04;
        s.cameraPos = [0, 0.1, isMobile ? 5.35 : 4.95];
        s.cameraTarget = [0, 0.02, 0];
        s.fov = 34;
        s.keyIntensity = 1.55;
        s.rimHex = '#FFE8D4';
        s.highlightPart = 'none';
        applyThemeColors('#F4EFE5', '#30251F', '#6B594E', '#A65337');
      };

      ScrollTrigger.create({
        trigger: '#closing-cta',
        start: 'top 75%',
        end: 'bottom bottom',
        onEnter: applyClosingPose,
        onEnterBack: applyClosingPose,
      });
    }, stageRef);

    return () => {
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [applyThemeColors, reducedMotion]);

  // Toggle Free-Inspect 360° orbit mode
  const handleToggleInspect = useCallback(() => {
    setFreeInspect((prev) => !prev);
  }, []);

  const isDarkStage =
    activeSection === 'the-texture' ||
    activeSection === 'the-neck' ||
    activeSection === 'the-steel-base';

  const currentKeyframe =
    STORY_KEYFRAMES.find((k) => k.id === activeSection) ?? STORY_KEYFRAMES[0];

  return (
    <div
      ref={stageRef}
      className="relative min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: '#F4EFE5',
        color: '#30251F',
      }}
    >
      {/* Initial Loading Curtain */}
      <div
        aria-hidden={sceneReady}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4EFE5] text-[#30251F] transition-opacity duration-700 pointer-events-none ${
          sceneReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-editorial text-3xl sm:text-4xl tracking-[0.34em] uppercase">
          MOTALE
        </p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-[#A65337]">
          Preparing Sculptural Form
        </p>
      </div>

      {/* Minimal Top Navigation */}
      <Navbar
        onNavigate={navigateTo}
        onOpenContact={() => setActiveModal({ type: 'contact' })}
        onOpenDiscover={() => setActiveModal({ type: 'discover' })}
        isDarkStage={isDarkStage && inStoryTrack}
      />

      {/* Pinned Central 3D Canvas (upper 45svh on mobile so text sits cleanly below; full-screen center lane on desktop) */}
      <div
        className={`fixed top-14 left-0 right-0 h-[45svh] lg:inset-0 lg:h-full z-10 ${
          freeInspect ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'
        }`}
        aria-hidden={!freeInspect}
      >
        <BottleCanvas
          scrollStateRef={scrollStateRef}
          activeSection={activeSection}
          reducedMotion={reducedMotion}
          freeInspect={freeInspect}
          onReady={() => setSceneReady(true)}
        />
      </div>

      {/* Free-Inspect Floating Banner when active */}
      {freeInspect ? (
        <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 flex items-center gap-3 rounded-full bg-[#30251F] text-[#F4EFE5] px-5 py-2.5 shadow-xl">
          <Rotate3d className="h-4 w-4 text-[#D8C4A5]" />
          <span className="text-[11px] uppercase tracking-[0.2em]">
            Drag to rotate · Scroll to zoom
          </span>
          <button
            type="button"
            onClick={() => setFreeInspect(false)}
            aria-label="Exit 360 inspect mode"
            className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F4EFE5]/15 hover:bg-[#F4EFE5]/25 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      {/* Compact Chapter Progress Rail during Storytelling Sections A-F */}
      {inStoryTrack && activeSection !== 'hero' && !freeInspect ? (
        <aside
          aria-label="Story chapter navigation"
          className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2 hidden sm:flex items-center gap-2 rounded-full px-4 py-2 backdrop-blur-md border border-current/12 bg-current/[0.04]"
        >
          {STORY_KEYFRAMES.slice(1).map((kf, idx) => {
            const active = kf.id === activeSection;
            return (
              <button
                key={kf.id}
                type="button"
                onClick={() => navigateTo(`#${kf.id}`)}
                title={kf.label}
                aria-label={`Jump to ${kf.label}`}
                className={`group flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#A65337] text-[#F4EFE5] font-medium'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                <span>0{idx + 1}</span>
                {active ? (
                  <span className="hidden md:inline">
                    {kf.id.replace('the-', '').replace('-', ' ')}
                  </span>
                ) : null}
              </button>
            );
          })}
          <span className="mx-1 h-3 w-px bg-current/20" />
          <button
            type="button"
            onClick={handleToggleInspect}
            title="Interact directly with the 3D bottle"
            className="inline-flex items-center gap-1 px-2 py-1 text-[10px] uppercase tracking-[0.18em] opacity-75 hover:opacity-100 cursor-pointer"
          >
            <Rotate3d className="h-3.5 w-3.5" />
            <span>360°</span>
          </button>
        </aside>
      ) : null}

      {/* Main Content Flow */}
      <main className="relative z-20 pointer-events-none">
        {/* Track 1: Hero + 6 Storytelling Sections */}
        <div id="story-track" className="relative pointer-events-none">
          {STORY_KEYFRAMES.map((kf, index) => (
            <StorySection
              key={kf.id}
              keyframe={kf}
              isHero={index === 0}
              onScrollNext={() => navigateTo('#the-form')}
            />
          ))}
        </div>

        {/* Track 2: Honest Technical Specifications Sheet */}
        <div className="pointer-events-auto">
          <SpecsSection />
        </div>

        {/* Track 3: Closing Full-Screen Composition with Pinned 3D Bottle */}
        <div className="pointer-events-none">
          <ClosingCta
            onOpenDiscover={() => setActiveModal({ type: 'discover' })}
            onExploreDesign={handleToggleInspect}
            freeInspect={freeInspect}
          />
        </div>

        {/* Track 4: Editorial Footer */}
        <div className="pointer-events-auto">
          <Footer
            onNavigate={navigateTo}
            onOpenContact={() => setActiveModal({ type: 'contact' })}
            onOpenLegal={(doc: LegalDocKey) =>
              setActiveModal({ type: 'legal', doc })
            }
          />
        </div>
      </main>

      {/* Screen-reader live region announcing chapter transitions */}
      <div className="sr-only" aria-live="polite">
        {currentKeyframe.label}: {currentKeyframe.headline}
      </div>

      {/* Interactive Modals (Discover, Contact, Legal) */}
      <Modals modal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
