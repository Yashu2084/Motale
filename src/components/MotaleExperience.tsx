'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import { Layers, Rotate3d, X } from 'lucide-react';
import {
  STORY_KEYFRAMES,
  type FormAngleView,
  type SectionId,
} from '@/data/motale';
import type { ScrollState } from './three/MotaleBottle';
import { Navbar } from './Navbar';
import { StorySection } from './StorySection';
import { DetailsSection } from './DetailsSection';
import { SpecsSection } from './SpecsSection';
import { PhilosophySection } from './PhilosophySection';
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

const INSPECT_HOTSPOTS = [
  { id: 'handle', label: 'Ergonomic Loop', detail: 'Integrated cap-crown carry arch' },
  { id: 'neck', label: 'Metallic Sealing Ring', detail: 'Brushed collar & silicone gasket' },
  { id: 'body', label: 'Terracotta Exterior', detail: 'Matka hourglass tactile finish' },
  { id: 'base', label: 'Stainless Steel Base', detail: 'Protective brushed lower chassis' },
] as const;

export function MotaleExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [navDarkStage, setNavDarkStage] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [freeInspect, setFreeInspect] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [activeFormAngle, setActiveFormAngle] = useState<FormAngleView['id']>('front');
  const [overrideRotationY, setOverrideRotationY] = useState<number | null>(null);
  const [manualExplode, setManualExplode] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [inStoryTrack, setInStoryTrack] = useState(true);
  const [inClosingReveal, setInClosingReveal] = useState(false);

  const scrollStateRef = useRef<ScrollState>({
    progress: 0,
    highlightPart: 'none',
    rotationY: STORY_KEYFRAMES[0].rotationY,
    tiltX: STORY_KEYFRAMES[0].tiltX,
    tiltZ: STORY_KEYFRAMES[0].tiltZ,
    bottleOffsetY: STORY_KEYFRAMES[0].bottleOffsetY,
    bottleOffsetX: STORY_KEYFRAMES[0].bottleOffsetX,
    cameraPos: [...STORY_KEYFRAMES[0].cameraPos],
    cameraTarget: [...STORY_KEYFRAMES[0].cameraTarget],
    fov: STORY_KEYFRAMES[0].fov,
    explodeAmount: STORY_KEYFRAMES[0].explodeAmount,
    keyIntensity: STORY_KEYFRAMES[0].keyIntensity,
    rimHex: STORY_KEYFRAMES[0].rimHex,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Subtle custom editorial cursor on desktop fine-pointer devices
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const cursor = cursorRef.current;
    if (!cursor) return;

    let visible = false;
    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        cursor.style.opacity = '1';
      }
      const target = e.target as HTMLElement | null;
      const isExplore = Boolean(target?.closest('[data-cursor="explore"]'));
      const scale = isExplore ? 2.4 : 1;
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(${scale})`;
      cursor.dataset.mode = isExplore ? 'explore' : 'default';
    };
    const onLeave = () => {
      visible = false;
      cursor.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  const navigateTo = useCallback(
    (target: string) => {
      setFreeInspect(false);
      setOverrideRotationY(null);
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
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      if (!reducedMotion) {
        gsap.fromTo(
          '.hero-animate-left > *',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.2,
          }
        );
        gsap.fromTo(
          '.hero-animate-right > *',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.35,
          }
        );
      }

      // Master Storyline ScrollTrigger (Hero -> Section 06)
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
          s.bottleOffsetY = THREE.MathUtils.lerp(
            k0.bottleOffsetY,
            k1.bottleOffsetY,
            localT
          );
          s.bottleOffsetX = isMobile
            ? 0
            : THREE.MathUtils.lerp(k0.bottleOffsetX, k1.bottleOffsetX, localT);

          s.explodeAmount = THREE.MathUtils.lerp(
            k0.explodeAmount,
            k1.explodeAmount,
            localT
          );

          const zScale = isMobile ? 1.05 : 1;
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

          if (nearest.id !== 'the-form') {
            setOverrideRotationY(null);
          }

          setActiveSection((prev) =>
            prev === nearest.id ? prev : nearest.id
          );
          setNavDarkStage(
            nearest.id === 'the-material' ||
              nearest.id === 'the-neck' ||
              nearest.id === 'the-steel-base'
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
        onLeave: () => {
          setInStoryTrack(false);
          setNavDarkStage(false);
          applyThemeColors('#F4EFE5', '#30251F', '#635348', '#A65337');
        },
      });

      // Accurate Navbar Contrast Tracking for Sections 07–11
      const navSections: Array<{ selector: string; dark: boolean }> = [
        { selector: '#the-details', dark: false },
        { selector: '#specifications', dark: false },
        { selector: '#philosophy', dark: true },
        { selector: '#closing-cta', dark: false },
        { selector: 'footer', dark: true },
      ];
      navSections.forEach(({ selector, dark }) => {
        const el = document.querySelector(selector);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 64px',
          end: 'bottom 64px',
          onEnter: () => setNavDarkStage(dark),
          onEnterBack: () => setNavDarkStage(dark),
        });
      });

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
              { opacity: 0, x: -28, y: 14 },
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.78,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 74%',
                  end: 'bottom 26%',
                  toggleActions: 'play reverse play reverse',
                },
              }
            );
          }

          if (rightCol) {
            gsap.fromTo(
              rightCol,
              { opacity: 0, x: 28, y: -10 },
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.78,
                delay: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 74%',
                  end: 'bottom 26%',
                  toggleActions: 'play reverse play reverse',
                },
              }
            );
          }
        });

        const mediaEls = gsap.utils.toArray<HTMLElement>('.clip-reveal-media');
        mediaEls.forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(10% 0% 10% 0%)', scale: 1.05 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      }

      // Closing Reveal stage pose
      const applyClosingPose = () => {
        const isMobile = window.innerWidth < 1024;
        const s = scrollStateRef.current;
        s.rotationY = Math.PI * 2 + 0.14;
        s.tiltX = 0;
        s.tiltZ = 0;
        s.bottleOffsetY = -0.02;
        s.bottleOffsetX = 0;
        s.explodeAmount = 0;
        s.cameraPos = [0, 0.04, isMobile ? 4.95 : 4.55];
        s.cameraTarget = [0, 0.01, 0];
        s.fov = 32;
        s.keyIntensity = 1.55;
        s.rimHex = '#FFE8D4';
        s.highlightPart = 'none';
        applyThemeColors('#F4EFE5', '#30251F', '#635348', '#A65337');
      };

      ScrollTrigger.create({
        trigger: '#closing-cta',
        start: 'top 78%',
        end: 'bottom bottom',
        onEnter: () => {
          setInClosingReveal(true);
          applyClosingPose();
        },
        onEnterBack: () => {
          setInClosingReveal(true);
          applyClosingPose();
        },
        onLeave: () => setInClosingReveal(false),
        onLeaveBack: () => setInClosingReveal(false),
      });
    }, stageRef);

    return () => {
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [applyThemeColors, reducedMotion]);

  const handleToggleInspect = useCallback(() => {
    setFreeInspect((prev) => {
      const next = !prev;
      if (next) {
        // Reset camera to full upright bottle framing when entering 360° Inspect from anywhere
        const isMobile = window.innerWidth < 1024;
        const s = scrollStateRef.current;
        s.rotationY = Math.PI * 2 + 0.18;
        s.tiltX = 0;
        s.tiltZ = 0;
        s.bottleOffsetY = -0.02;
        s.bottleOffsetX = 0;
        s.cameraPos = [0, 0.04, isMobile ? 4.95 : 4.55];
        s.cameraTarget = [0, 0.01, 0];
        s.fov = 32;
        s.highlightPart = 'none';
      } else {
        setActiveHotspot(null);
      }
      return next;
    });
  }, []);

  const handleSelectFormAngle = useCallback((view: FormAngleView) => {
    setActiveFormAngle(view.id);
    setOverrideRotationY(view.rotationY);
  }, []);

  const currentKeyframe =
    STORY_KEYFRAMES.find((k) => k.id === activeSection) ?? STORY_KEYFRAMES[0];

  // On mobile/portrait tablet (<1024px), keep the upper 3D studio stage cleanly opaque-backed above scrolling story text
  const showBottleStage = inStoryTrack || inClosingReveal || freeInspect;

  return (
    <div
      ref={stageRef}
      className="relative min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: '#F4EFE5',
        color: '#30251F',
      }}
    >
      {/* Subtle Desktop Editorial Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block h-4 w-4 rounded-full border border-[#A65337]/75 bg-[#A65337]/10 opacity-0 transition-[width,height,background-color] duration-200"
      />

      {/* Initial Cinematic Loading Curtain */}
      <div
        aria-hidden={sceneReady}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#252321] text-[#F4EFE5] transition-opacity duration-700 pointer-events-none ${
          sceneReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-editorial text-4xl sm:text-5xl tracking-[0.34em] uppercase">
          MOTALE
        </p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-[#D8C4A5]">
          Every Bottle Has a Story
        </p>
      </div>

      {/* Minimal Top Navigation */}
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        freeInspect={freeInspect}
        onNavigate={navigateTo}
        onToggleInspect={handleToggleInspect}
        onOpenContact={() => setActiveModal({ type: 'contact' })}
        onOpenDiscover={() => setActiveModal({ type: 'discover' })}
        isDarkStage={freeInspect ? false : navDarkStage}
      />

      {/* Mobile/Tablet Upper Studio Mask so scrolled text never renders behind/across the bottle */}
      {showBottleStage && !freeInspect ? (
        <div
          aria-hidden="true"
          className="fixed top-14 left-0 right-0 h-[36svh] lg:hidden z-20 pointer-events-none transition-colors duration-300"
          style={{
            background:
              'linear-gradient(to bottom, var(--motale-bg) 88%, transparent 100%)',
          }}
        />
      ) : null}

      {/* Pinned Central 3D Canvas */}
      <div
        className={`fixed ${
          freeInspect
            ? 'inset-0 top-14 z-[35] bg-[#F4EFE5]/96 backdrop-blur-md pointer-events-auto cursor-grab active:cursor-grabbing'
            : `top-14 left-0 right-0 h-[34svh] lg:inset-0 lg:h-full ${
                showBottleStage ? 'z-20 lg:z-10' : 'z-10 opacity-0 lg:opacity-100'
              } pointer-events-none`
        }`}
        aria-hidden={!freeInspect}
      >
        <BottleCanvas
          scrollStateRef={scrollStateRef}
          activeSection={activeSection}
          reducedMotion={reducedMotion}
          freeInspect={freeInspect}
          manualExplode={manualExplode}
          overrideRotationY={overrideRotationY}
          onReady={() => setSceneReady(true)}
        />
      </div>

      {/* Free-Inspect Floating Control & Hotspot Bar when active */}
      {freeInspect ? (
        <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 flex flex-col items-center gap-3 w-[92vw] max-w-2xl">
          {activeHotspot ? (
            <div className="rounded-full bg-[#F4EFE5]/95 text-[#30251F] border border-[#30251F]/15 px-5 py-2 text-xs shadow-lg backdrop-blur-md">
              <strong className="uppercase tracking-[0.16em] mr-2 text-[#A65337]">
                {INSPECT_HOTSPOTS.find((h) => h.id === activeHotspot)?.label}:
              </strong>
              <span>
                {INSPECT_HOTSPOTS.find((h) => h.id === activeHotspot)?.detail}
              </span>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-center gap-2 rounded-full bg-[#252321]/95 text-[#F4EFE5] px-4 py-2.5 shadow-2xl border border-[#F4EFE5]/12 backdrop-blur-md">
            <Rotate3d className="h-4 w-4 text-[#D8C4A5]" />
            <span className="text-[10px] uppercase tracking-[0.18em] mr-1 hidden sm:inline">
              Drag to orbit · Scroll to zoom
            </span>
            {INSPECT_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() =>
                  setActiveHotspot((prev) => (prev === spot.id ? null : spot.id))
                }
                className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  activeHotspot === spot.id
                    ? 'bg-[#A65337] text-[#F4EFE5]'
                    : 'bg-[#F4EFE5]/10 hover:bg-[#F4EFE5]/20'
                }`}
              >
                {spot.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setManualExplode((p) => !p)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.16em] cursor-pointer ${
                manualExplode
                  ? 'bg-[#D8C4A5] text-[#252321]'
                  : 'bg-[#F4EFE5]/10 hover:bg-[#F4EFE5]/20'
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>Explode</span>
            </button>
            <button
              type="button"
              onClick={handleToggleInspect}
              aria-label="Exit 360 inspect mode"
              className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F4EFE5]/15 hover:bg-[#F4EFE5]/25 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Compact Chapter Progress Rail during Storytelling Sections 01-06 */}
      {inStoryTrack && activeSection !== 'hero' && !freeInspect ? (
        <aside
          aria-label="Story chapter navigation"
          className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2 hidden sm:flex items-center gap-1.5 rounded-full px-4 py-2 backdrop-blur-md border border-current/15 bg-current/[0.06]"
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
                className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#A65337] text-[#F4EFE5] font-medium'
                    : 'opacity-70 hover:opacity-100'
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
          <span className="mx-1 h-3 w-px bg-current/25" />
          <button
            type="button"
            onClick={handleToggleInspect}
            title="Interact directly with the 3D bottle"
            className="inline-flex items-center gap-1 px-2 py-1 text-[10px] uppercase tracking-[0.18em] opacity-80 hover:opacity-100 cursor-pointer"
          >
            <Rotate3d className="h-3.5 w-3.5" />
            <span>360°</span>
          </button>
        </aside>
      ) : null}

      {/* Main Content Flow (no z-index on main so child z-10/z-20/z-30 participate cleanly in root stacking) */}
      <main className="relative pointer-events-none">
        {/* Track 1: Hero + Sections 01–06 (Live 360° 3D Storytelling) */}
        <div id="story-track" className="relative z-10 lg:z-20 pointer-events-none">
          {STORY_KEYFRAMES.map((kf, index) => (
            <StorySection
              key={kf.id}
              keyframe={kf}
              isHero={index === 0}
              onScrollNext={() => navigateTo('#the-idea')}
              onToggleInspect={handleToggleInspect}
              activeFormAngle={activeFormAngle}
              onSelectFormAngle={handleSelectFormAngle}
              manualExplode={manualExplode}
              onToggleExplode={() => setManualExplode((p) => !p)}
            />
          ))}
        </div>

        {/* Track 2: Section 07 — The Details (z-30 opaque page covers mobile upper bottle stage cleanly) */}
        <div className="relative z-30 pointer-events-auto">
          <DetailsSection />
        </div>

        {/* Track 3: Section 08 — Product Specifications */}
        <div className="relative z-30 pointer-events-auto">
          <SpecsSection />
        </div>

        {/* Track 4: Section 09 — The MOTALE Philosophy */}
        <div className="relative z-30 pointer-events-auto">
          <PhilosophySection reducedMotion={reducedMotion} />
        </div>

        {/* Track 5: Section 10 — Final Product Reveal with Pinned 3D Bottle */}
        <div className="relative z-10 lg:z-20 pointer-events-none">
          <ClosingCta
            onOpenDiscover={() => setActiveModal({ type: 'discover' })}
            onExploreDesign={handleToggleInspect}
            freeInspect={freeInspect}
          />
        </div>

        {/* Track 6: Section 11 — Editorial Footer */}
        <div className="relative z-30 pointer-events-auto">
          <Footer
            onNavigate={navigateTo}
            onOpenContact={() => setActiveModal({ type: 'contact' })}
            onOpenDiscover={() => setActiveModal({ type: 'discover' })}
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
