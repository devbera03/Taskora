'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';

const NAV_LINKS = [
  { label: 'Product', href: '#product', caret: true },
  { label: 'Solutions', href: '#solutions', caret: true },
  { label: 'Learn', href: '#learn', caret: true },
  { label: 'Pricing', href: '#pricing', caret: false },
  { label: 'Enterprise', href: '#enterprise', caret: false },
];

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled
          ? 'border-line shadow-[0_8px_24px_-18px_rgba(32,32,32,0.25)]'
          : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1144px] items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <Logo markClassName="h-7 w-7" wordmarkClassName="text-[23px]" />
          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[14px] font-medium text-[#3d3d3e] transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                {link.label}
                {link.caret && (
                  <ChevronDown className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
                )}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/app"
            className="rounded-lg px-3 py-2 text-[14px] font-medium text-muted-ink transition hover:bg-cloud hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Get a Demo
          </Link>
          <Link
            href="/app"
            className="rounded-lg bg-[#f0f0f0] px-3.5 py-2 text-[14px] font-semibold text-ink transition hover:bg-[#e6e6e6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Login
          </Link>
          <Link
            href="/app"
            className="rounded-lg bg-ink px-3.5 py-2 text-[14px] font-semibold text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
          >
            Sign Up
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/app"
            className="rounded-lg bg-ink px-3.5 py-2 text-[13px] font-semibold text-white"
          >
            Sign Up
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink transition hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pb-5 pt-3 shadow-[0_24px_40px_-24px_rgba(32,32,32,0.3)] lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-[#f3f3f3] py-3 text-[15px] font-semibold text-ink"
              >
                {link.label}
                {link.caret && (
                  <ChevronDown className="h-4 w-4 text-faint" aria-hidden="true" />
                )}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              href="/app"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-[#f0f0f0] px-4 py-2.5 text-center text-sm font-semibold text-ink"
            >
              Login
            </Link>
            <Link
              href="/app"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get Started. It&apos;s FREE
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
