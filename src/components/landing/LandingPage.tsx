import Link from 'next/link';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { LandingNav } from '@/components/landing/LandingNav';
import { HeroPreview } from '@/components/landing/HeroPreview';
import {
  CtaBand,
  Features,
  LandingFooter,
  Learn,
  LogoCloud,
  Pricing,
  Solutions,
} from '@/components/landing/LandingSections';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <LandingNav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-20 sm:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(123,104,238,0.08),transparent)]"
          />
          <div className="relative mx-auto max-w-[1144px] px-5 sm:px-8">
            <Link
              href="#product"
              className="group inline-flex items-center gap-2 rounded-full bg-[linear-gradient(white,white)_padding-box,linear-gradient(100deg,#fa24ce,#7b68ee,#0091ff)_border-box] border-[1.5px] border-transparent px-4 py-2 text-[13px] font-bold text-ink shadow-[0_6px_18px_-12px_rgba(123,104,238,0.6)] transition hover:shadow-[0_8px_22px_-12px_rgba(123,104,238,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Try Taskora Brain
              <span className="text-brand-deep transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                →
              </span>
            </Link>

            <h1 className="mt-7 font-display text-[42px] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#202020] sm:text-[58px] lg:whitespace-nowrap lg:text-[66px] xl:text-[68px]">
              One workspace built to{' '}
              <span className="bg-[linear-gradient(98deg,#202020_20%,#6b6b6b_100%)] bg-clip-text text-transparent">
                plan &amp; ship
              </span>
            </h1>

            <p className="mt-6 max-w-[680px] text-[18px] leading-[1.5] text-[#4b4b4b] sm:text-[23px]">
              Taskora connects your tasks, spaces, and conversations to a workspace that helps your team find answers, take action, and build together.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link
                href="/app"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#202020] px-6 py-3.5 text-[16px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.2)] transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto"
              >
                Get Started. It&apos;s FREE
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/app"
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#f0f0f0] px-6 py-3.5 text-[16px] font-semibold text-[#202020] transition hover:bg-[#e6e6e6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:w-auto"
              >
                Get a Demo
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted-ink">
              <span>Free forever. No credit card.</span>
              <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <span className="flex items-center gap-0.5 text-[#fd9a46]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span>4.9 from 12k+ teams</span>
              </span>
            </div>

            <div className="mt-12 sm:mt-16">
              <HeroPreview />
            </div>
          </div>
        </section>

        <LogoCloud />
        <Features />
        <Solutions />
        <Learn />
        <Pricing />
        <CtaBand />
      </main>
      <LandingFooter />
    </div>
  );
}
