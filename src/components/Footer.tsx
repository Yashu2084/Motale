'use client';

import React from 'react';
import { NAV_LINKS } from '@/data/motale';

export type LegalDocKey = 'privacy' | 'terms' | 'shipping';

interface FooterProps {
  onNavigate: (href: string) => void;
  onOpenContact: () => void;
  onOpenDiscover: () => void;
  onOpenLegal: (doc: LegalDocKey) => void;
}

export function Footer({
  onNavigate,
  onOpenContact,
  onOpenDiscover,
  onOpenLegal,
}: FooterProps) {
  return (
    <footer className="relative z-20 bg-[#252321] text-[#F4EFE5] border-t border-[#F4EFE5]/10 py-16 sm:py-20">
      <div className="motale-frame">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#F4EFE5]/12">
          {/* Brand Identity & About */}
          <div className="lg:col-span-5 space-y-4">
            <p className="font-editorial text-3xl sm:text-4xl tracking-[0.28em] font-medium">
              MOTALE
            </p>
            <p className="font-display italic text-xl text-[#D8C4A5]">
              Every Bottle Has a Story.
            </p>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#F4EFE5]/70">
              A contemporary Indian lifestyle bottle brand inspired by the
              traditional matka — pairing sculptural curves, tactile earthiness,
              and thoughtful daily utility.
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#D8C4A5]/80 pt-1">
              Rooted in Earth. Made for Today.
            </p>
          </div>

          {/* Product Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D8C4A5] font-semibold">
              Product
            </p>
            <ul className="space-y-2.5 text-sm text-[#F4EFE5]/80">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="transition-colors hover:text-[#D8C4A5]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Contact */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D8C4A5] font-semibold">
              Studio
            </p>
            <ul className="space-y-2.5 text-sm text-[#F4EFE5]/80">
              <li>
                <a
                  href="#philosophy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#philosophy');
                  }}
                  className="transition-colors hover:text-[#D8C4A5]"
                >
                  About MOTALE
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDiscover}
                  className="transition-colors hover:text-[#D8C4A5] cursor-pointer text-left"
                >
                  First Edition Access
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="transition-colors hover:text-[#D8C4A5] cursor-pointer text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D8C4A5] font-semibold">
                Social
              </p>
              <ul className="space-y-2.5 text-sm text-[#F4EFE5]/80">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D8C4A5]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D8C4A5]"
                  >
                    Pinterest
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D8C4A5] font-semibold">
                Legal
              </p>
              <ul className="space-y-2.5 text-sm text-[#F4EFE5]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="transition-colors hover:text-[#D8C4A5] cursor-pointer text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="transition-colors hover:text-[#D8C4A5] cursor-pointer text-left"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('shipping')}
                    className="transition-colors hover:text-[#D8C4A5] cursor-pointer text-left"
                  >
                    Shipping &amp; Returns
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 text-xs text-[#F4EFE5]/55">
          <p>© 2026 MOTALE. All rights reserved.</p>
          <p className="tracking-[0.18em] uppercase text-[10px]">
            MOTA (Matka) · TALE (Story) · Sculptural Form 1 Litre
          </p>
        </div>
      </div>
    </footer>
  );
}
