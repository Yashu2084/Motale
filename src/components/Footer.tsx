'use client';

import React from 'react';
import { NAV_LINKS } from '@/data/motale';

export type LegalDocKey = 'privacy' | 'terms' | 'shipping';

interface FooterProps {
  onNavigate: (href: string) => void;
  onOpenContact: () => void;
  onOpenLegal: (doc: LegalDocKey) => void;
}

export function Footer({
  onNavigate,
  onOpenContact,
  onOpenLegal,
}: FooterProps) {
  return (
    <footer className="relative z-20 bg-[#30251F] text-[#F4EFE5] border-t border-[#F4EFE5]/10 px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#F4EFE5]/12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-3">
            <p className="font-editorial text-2xl sm:text-3xl tracking-[0.28em] font-medium">
              MOTALE
            </p>
            <p className="font-editorial italic text-lg text-[#D8C4A5]">
              Every Bottle Has a Story.
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-[#F4EFE5]/60 pt-2">
              Rooted in Earth. Made for Today.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D8C4A5] font-semibold">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#F4EFE5]/80">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.sectionId === null) {
                        onOpenContact();
                      } else {
                        onNavigate(item.href);
                      }
                    }}
                    className="transition-colors hover:text-[#D8C4A5]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-2 space-y-3">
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

          {/* Legal Column */}
          <div className="lg:col-span-3 space-y-3">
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

        {/* Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 text-xs text-[#F4EFE5]/55">
          <p>© 2026 MOTALE. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase text-[10px]">
            MOTA (Matka) · TALE (Story)
          </p>
        </div>
      </div>
    </footer>
  );
}
