import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export default function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.07]">
      {/* Subtle ambient cobalt gradient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[460px] w-[560px] rounded-full bg-blue-600/[0.08] blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-blue-400">
              {PROFILE.role} <span aria-hidden="true" className="mx-2 text-zinc-600">·</span> {PROFILE.university}, Bengaluru
            </p>

            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-[1.0625rem]">
              {PROFILE.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0F1218] px-6 py-3 text-sm font-semibold text-zinc-200 hover:border-white/30 hover:bg-[#161B24] hover:text-white active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center px-3 py-3 text-sm font-medium text-zinc-300 underline decoration-zinc-700 underline-offset-4 hover:text-white hover:decoration-blue-400 transition-colors whitespace-nowrap shrink-0"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#0F1218] lg:min-h-[400px]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#0B0E14] to-[#07090D] p-8 text-center">
                  <Terminal className="h-10 w-10 text-blue-400" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-medium text-white">{PROFILE.name}</p>
                  <p className="mt-1 text-xs text-zinc-400">{PROFILE.degree}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090D]/80 via-[#07090D]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-medium tracking-wide text-zinc-300">
                  {PROFILE.name} <span aria-hidden="true" className="mx-1.5 text-zinc-500">·</span> {PROFILE.location}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="py-5 sm:px-5 first:sm:pl-0 last:lg:pr-0">
              <p className="text-xs font-medium text-zinc-500">{item.label}</p>
              <p className="mt-1.5 font-display text-base font-medium tabular-nums text-zinc-100">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
