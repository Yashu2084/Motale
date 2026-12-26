'use client';

import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { MotaleBottle, type ScrollState } from './MotaleBottle';
import { StudioEnvironment } from './StudioEnvironment';
import { WebGLFallback } from './WebGLFallback';
import type { SectionId } from '@/data/motale';

interface BottleCanvasProps {
  scrollStateRef: React.MutableRefObject<ScrollState>;
  activeSection: SectionId;
  reducedMotion: boolean;
  freeInspect: boolean;
  manualExplode?: boolean;
  overrideRotationY?: number | null;
  onReady?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function BottleCanvas({
  scrollStateRef,
  activeSection,
  reducedMotion,
  freeInspect,
  manualExplode = false,
  overrideRotationY = null,
  onReady,
}: BottleCanvasProps) {
  const [webglSupported] = useState(() => detectWebGLSupport());
  const [quality, setQuality] = useState<'high' | 'low'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'low' : 'high'
  );
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const updateQuality = () => {
      const isNarrow = window.innerWidth < 768;
      setQuality(isNarrow ? 'low' : 'high');
    };
    window.addEventListener('resize', updateQuality, { passive: true });
    return () => window.removeEventListener('resize', updateQuality);
  }, []);

  if (!webglSupported || contextLost) {
    return (
      <WebGLFallback
        activeSection={activeSection}
        manualExplode={manualExplode}
        reason="Interactive 3D view replaced by sculptural illustration because WebGL is unavailable."
      />
    );
  }

  return (
    <CanvasErrorBoundary
      fallback={
        <WebGLFallback
          activeSection={activeSection}
          manualExplode={manualExplode}
          reason="Fallback sculptural illustration rendered."
        />
      }
    >
      <Canvas
        shadows
        dpr={quality === 'high' ? [1, 2] : [1, 1.5]}
        camera={{ position: [0, 0.04, 6.25], fov: 31, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          onReady?.();
        }}
        className="h-full w-full"
        style={{ touchAction: freeInspect ? 'none' : 'pan-y' }}
      >
        <Suspense fallback={null}>
          <StudioEnvironment
            scrollStateRef={scrollStateRef}
            quality={quality}
            reducedMotion={reducedMotion}
            freeInspect={freeInspect}
          />
          <MotaleBottle
            scrollStateRef={scrollStateRef}
            quality={quality}
            reducedMotion={reducedMotion}
            freeInspect={freeInspect}
            manualExplode={manualExplode}
            overrideRotationY={overrideRotationY}
          />
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
