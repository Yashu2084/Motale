'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '@/data/motale';
import type { LegalDocKey } from './Footer';

export type ActiveModal =
  | { type: 'discover' }
  | { type: 'contact' }
  | { type: 'legal'; doc: LegalDocKey }
  | null;

interface ModalsProps {
  modal: ActiveModal;
  onClose: () => void;
}

function ModalFormBody({
  type,
  onClose,
}: {
  type: 'discover' | 'contact';
  onClose: () => void;
}) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-6 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#4A503A]" />
        <h3 className="font-editorial text-3xl font-medium">
          {type === 'discover'
            ? 'You Are on the First-Edition List.'
            : 'Message Received.'}
        </h3>
        <p className="text-sm leading-relaxed text-[#6B594E] max-w-sm mx-auto">
          {type === 'discover'
            ? 'Thank you for welcoming MOTALE into your daily ritual. We will reach out ahead of the inaugural Sculptural Form 1L release.'
            : 'Our design studio has noted your inquiry and will respond shortly.'}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 rounded-full bg-[#30251F] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] cursor-pointer"
        >
          Return to Experience
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#A65337] font-semibold">
          {type === 'discover' ? 'First Edition · 1 Litre' : 'MOTALE Studio'}
        </p>
        <h3 className="font-editorial text-3xl font-medium">
          {type === 'discover' ? 'Discover MOTALE' : 'Connect With Us'}
        </h3>
        <p className="text-xs sm:text-sm text-[#6B594E]">
          {type === 'discover'
            ? 'Receive private release access and craftsmanship dispatches for the Sculptural Form.'
            : 'Questions regarding press, retail partnerships, or craftsmanship? Write to our studio.'}
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <label
            htmlFor="motale-name"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#5E4D42] mb-1.5"
          >
            Name
          </label>
          <input
            id="motale-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Mehta"
            className="w-full border border-[#30251F]/20 bg-white/60 px-4 py-3 text-sm text-[#30251F] outline-none focus:border-[#A65337]"
          />
        </div>

        <div>
          <label
            htmlFor="motale-email"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#5E4D42] mb-1.5"
          >
            Email Address
          </label>
          <input
            id="motale-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-[#30251F]/20 bg-white/60 px-4 py-3 text-sm text-[#30251F] outline-none focus:border-[#A65337]"
          />
        </div>

        {type === 'contact' ? (
          <div>
            <label
              htmlFor="motale-msg"
              className="block text-[10px] uppercase tracking-[0.2em] text-[#5E4D42] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="motale-msg"
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your inquiry..."
              className="w-full border border-[#30251F]/20 bg-white/60 px-4 py-3 text-sm text-[#30251F] outline-none focus:border-[#A65337]"
            />
          </div>
        ) : null}
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#A65337] py-3.5 text-xs uppercase tracking-[0.22em] font-medium text-[#F4EFE5] transition-colors hover:bg-[#8E432C] cursor-pointer"
      >
        {type === 'discover' ? 'Request Early Access' : 'Send Inquiry'}
      </button>
    </form>
  );
}

export function Modals({ modal, onClose }: ModalsProps) {
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#30251F]/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#F4EFE5] text-[#30251F] border border-[#30251F]/15 p-7 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#30251F]/15 text-[#30251F]/70 hover:text-[#30251F] hover:border-[#30251F]/40 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {modal.type === 'legal' ? (
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#A65337] font-semibold">
              {LEGAL_DOCUMENTS[modal.doc].updated}
            </p>
            <h3 className="font-editorial text-3xl font-medium">
              {LEGAL_DOCUMENTS[modal.doc].title}
            </h3>
            <div className="space-y-3 pt-2 text-sm leading-relaxed text-[#5E4D42]">
              {LEGAL_DOCUMENTS[modal.doc].paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        ) : (
          <ModalFormBody key={modal.type} type={modal.type} onClose={onClose} />
        )}
      </div>
    </div>
  );
}
