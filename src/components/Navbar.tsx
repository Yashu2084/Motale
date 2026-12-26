'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/motale';

interface NavbarProps {
  onNavigate: (target: string) => void;
  onOpenContact: () => void;
  onOpenDiscover: () => void;
  isDarkStage: boolean;
}

export function Navbar({
  onNavigate,
  onOpenContact,
  onOpenDiscover,
  isDarkStage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string, sectionId: string | null) => {
    setMobileOpen(false);
    if (sectionId === null) {
      onOpenContact();
      return;
    }
    onNavigate(href);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-colors duration-500"
      style={{
        color: 'var(--motale-fg)',
      }}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12 transition-colors duration-500 ${
          isDarkStage
            ? 'bg-[#30251F]/35 backdrop-blur-md border-b border-[#F4EFE5]/10'
            : 'bg-[#F4EFE5]/55 backdrop-blur-md border-b border-[#30251F]/8'
        }`}
      >
        {/* Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('#hero');
          }}
          className="font-editorial text-xl sm:text-2xl tracking-[0.26em] font-semibold uppercase transition-opacity hover:opacity-75"
        >
          MOTALE
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href, item.sectionId);
              }}
              className="text-xs uppercase tracking-[0.2em] font-medium opacity-80 transition-opacity hover:opacity-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenDiscover}
            className="hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer"
            style={{
              backgroundColor: 'var(--motale-accent)',
              color: '#F4EFE5',
            }}
          >
            Discover
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Touch Navigation Drawer */}
      {mobileOpen ? (
        <div
          className="md:hidden border-b border-current/10 px-6 py-6 backdrop-blur-xl transition-all"
          style={{
            backgroundColor: isDarkStage
              ? 'rgba(48, 37, 31, 0.96)'
              : 'rgba(244, 239, 229, 0.96)',
            color: isDarkStage ? '#F4EFE5' : '#30251F',
          }}
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href, item.sectionId);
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
                onOpenDiscover();
              }}
              className="mt-2 w-full rounded-full py-3.5 text-xs uppercase tracking-[0.22em] font-medium bg-[#A65337] text-[#F4EFE5] cursor-pointer"
            >
              Discover MOTALE
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
