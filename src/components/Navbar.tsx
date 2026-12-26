'use client';

import React, { useState } from 'react';
import { Menu, Rotate3d, X } from 'lucide-react';
import { NAV_LINKS, type SectionId } from '@/data/motale';

interface NavbarProps {
  activeSection: SectionId;
  scrollProgress: number;
  freeInspect: boolean;
  onNavigate: (target: string) => void;
  onToggleInspect: () => void;
  onOpenContact: () => void;
  onOpenDiscover: () => void;
  isDarkStage: boolean;
}

export function Navbar({
  activeSection,
  scrollProgress,
  freeInspect,
  onNavigate,
  onToggleInspect,
  onOpenContact,
  onOpenDiscover,
  isDarkStage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isDarkStage ? 'text-[#F4EFE5]' : 'text-[#30251F]'
      }`}
    >
      {/* Hairline Global Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-current/10 overflow-hidden">
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${Math.round(scrollProgress * 100)}%`,
            backgroundColor: isDarkStage ? '#D8C4A5' : '#A65337',
          }}
        />
      </div>

      <div
        className={`transition-colors duration-300 ${
          isDarkStage
            ? 'bg-[#252321]/78 backdrop-blur-md border-b border-[#F4EFE5]/12'
            : 'bg-[#F4EFE5]/84 backdrop-blur-md border-b border-[#30251F]/10'
        }`}
      >
        <div className="motale-frame flex items-center justify-between gap-4 py-3.5 sm:py-4">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('#hero');
            }}
            className="flex items-baseline gap-3 group shrink-0"
          >
            <span className="font-editorial text-xl sm:text-2xl xl:text-[1.65rem] tracking-[0.26em] font-semibold uppercase transition-opacity group-hover:opacity-75 whitespace-nowrap">
              MOTALE
            </span>
            <span className="hidden 2xl:inline text-[10px] tracking-[0.22em] uppercase opacity-55 whitespace-nowrap">
              Sculptural Form · 1L
            </span>
          </a>

          {/* Desktop Editorial Navigation (non-wrapping across 1024px–1920px+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-9"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.sectionId === activeSection;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  data-active={isActive}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="nav-link-line whitespace-nowrap text-[10px] xl:text-[11px] uppercase tracking-[0.17em] xl:tracking-[0.2em] font-medium opacity-85 transition-opacity hover:opacity-100"
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={onOpenContact}
              className="nav-link-line whitespace-nowrap text-[10px] xl:text-[11px] uppercase tracking-[0.17em] xl:tracking-[0.2em] font-medium opacity-85 transition-opacity hover:opacity-100 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleInspect}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3.5 xl:px-4 py-2 text-[10px] uppercase tracking-[0.18em] font-medium transition-all cursor-pointer whitespace-nowrap ${
                freeInspect
                  ? 'border-[#A65337] bg-[#A65337] text-[#F4EFE5]'
                  : 'border-current/25 hover:border-current/60'
              }`}
            >
              <Rotate3d className="h-3.5 w-3.5" />
              <span>{freeInspect ? 'Exit 360°' : '360°'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenDiscover}
              className={`hidden sm:inline-flex items-center justify-center rounded-full px-4 xl:px-5 py-2 text-[10px] uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                isDarkStage
                  ? 'bg-[#D8C4A5] text-[#252321] hover:bg-[#F4EFE5]'
                  : 'bg-[#A65337] text-[#F4EFE5] hover:bg-[#8E432C]'
              }`}
            >
              Discover
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/25 lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen ? (
        <div
          className={`lg:hidden border-b px-6 py-6 backdrop-blur-xl transition-all ${
            isDarkStage
              ? 'border-[#F4EFE5]/15 bg-[#252321] text-[#F4EFE5]'
              : 'border-[#30251F]/12 bg-[#F4EFE5] text-[#30251F]'
          }`}
        >
          <nav className="flex flex-col gap-3.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="py-2 text-sm uppercase tracking-[0.22em] font-medium border-b border-current/10"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="py-2 text-left text-sm uppercase tracking-[0.22em] font-medium border-b border-current/10 cursor-pointer"
            >
              Contact
            </button>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onToggleInspect();
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-current/25 py-3 text-[11px] uppercase tracking-[0.2em] font-medium cursor-pointer"
              >
                <Rotate3d className="h-3.5 w-3.5" />
                <span>360° Inspect</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDiscover();
                }}
                className="rounded-full py-3 text-[11px] uppercase tracking-[0.2em] font-medium bg-[#A65337] text-[#F4EFE5] cursor-pointer"
              >
                Discover
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
