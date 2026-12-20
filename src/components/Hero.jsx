import { useState } from 'react';
import {
  ArrowUpRight,
  Star,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { HERO_REVIEWS, PRACTICE_INFO } from '../data/practiceData';

export default function Hero({ onOpenBooking, onSelectService }) {
  const [reviewIdx, setReviewIdx] = useState(0);
  const currentReview = HERO_REVIEWS[reviewIdx];

  const handleTagClick = (serviceId) => {
    if (onSelectService) onSelectService(serviceId);
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cycleReview = (dir) => {
    setReviewIdx((prev) => (prev + dir + HERO_REVIEWS.length) % HERO_REVIEWS.length);
  };

  return (
    <section
      id="top"
      className="relative min-h-[680px] lg:min-h-[760px] flex items-end lg:items-center overflow-hidden bg-[#0E0A26] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-accountants.jpg`}
          alt="Chartered accountants reviewing financial statements and tax forecasts"
          className="h-full w-full object-cover object-[72%_25%] sm:object-[68%_22%] lg:object-center"
        />
        <div className="hero-gradient-overlay absolute inset-0" />
      </div>

      {/* Floating Contextual Tags */}
      <div className="hidden md:block pointer-events-none absolute inset-0 z-10 max-w-7xl mx-auto">
        {/* TAX Tag */}
        <button
          type="button"
          onClick={() => handleTagClick('tax-consultancy')}
          className="pointer-events-auto absolute top-[54%] left-[53%] xl:left-[54%] group flex items-center gap-2 glass-tag rounded-sm px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-white/95 hover:border-[#6DBF5D] hover:text-[#6DBF5D] transition-all cursor-pointer shadow-lg"
        >
          <span>TAX</span>
          <span className="hidden lg:inline-block h-px w-5 bg-white/35 group-hover:bg-[#6DBF5D]" />
        </button>

        {/* AUDIT Tag */}
        <button
          type="button"
          onClick={() => handleTagClick('accounting-auditing')}
          className="pointer-events-auto absolute top-[40%] right-[21%] xl:right-[22%] group flex items-center gap-2 glass-tag rounded-sm px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-white/95 hover:border-[#6DBF5D] hover:text-[#6DBF5D] transition-all cursor-pointer shadow-lg"
        >
          <span className="hidden lg:inline-block h-px w-5 bg-white/35 group-hover:bg-[#6DBF5D]" />
          <span>AUDIT</span>
        </button>

        {/* BOOKKEEPING Tag */}
        <button
          type="button"
          onClick={() => handleTagClick('bookkeeping')}
          className="pointer-events-auto hidden xl:flex absolute top-[26%] right-[6%] items-center gap-2 bg-[#6DBF5D] text-[#0E0A26] rounded-sm px-3 py-1.5 text-[11px] font-bold tracking-[0.16em] hover:bg-[#82CE73] transition-colors cursor-pointer shadow-lg"
        >
          <span>BOOKKEEPING</span>
        </button>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Hero Copy Column */}
          <div className="lg:col-span-7 max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-6 bg-[#6DBF5D]" />
              <span className="text-[11px] sm:text-[11.5px] font-semibold tracking-[0.2em] uppercase text-slate-200/90">
                {PRACTICE_INFO.eyebrow}
              </span>
            </div>

            <h1 className="text-[44px] sm:text-[58px] lg:text-[68px] font-semibold tracking-[-0.03em] leading-[1.03] text-white">
              Accountants you
              <br />
              can{' '}
              <span className="font-serif-editorial italic font-normal text-[#B5E8AC] tracking-[-0.01em]">
                rely on.
              </span>
            </h1>

            <p className="mt-5 sm:mt-6 text-[15.5px] sm:text-[17px] leading-relaxed text-slate-200/90 max-w-xl">
              Whether you are launching a venture, scaling across the UK, or preparing for an
              independent audit, KS Accountants Ltd delivers precision accounting, daily cloud
              bookkeeping, and proactive UK tax consultancy.
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] text-[#0E0A26] font-semibold text-[14px] px-6 py-3.5 shadow-xl shadow-black/25 transition-all cursor-pointer"
                >
                  Book a consultation
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  aria-label="Open consultation booking"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] text-[#0E0A26] shadow-xl shadow-black/25 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full glass-pill hover:bg-white/15 text-white font-medium text-[14px] px-6 py-3.5 transition-all"
              >
                Explore services
              </a>
            </div>

            {/* Mobile/Tablet Quick Service Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2 md:hidden">
              {[
                ['Accounting & Audit', 'accounting-auditing'],
                ['Bookkeeping', 'bookkeeping'],
                ['Tax Consultancy', 'tax-consultancy'],
              ].map(([label, id]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleTagClick(id)}
                  className="glass-tag rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#B5E8AC] cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-xs text-slate-300/85">
              <MapPin className="w-3.5 h-3.5 text-[#6DBF5D] shrink-0" />
              <span>{PRACTICE_INFO.fullAddress}</span>
            </div>
          </div>

          {/* Right Bottom Glassmorphic Client Review Card (anonymous, no client names) */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="glass-card-dark rounded-2xl p-5 sm:p-6 max-w-md w-full shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: currentReview.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#6DBF5D] text-[#6DBF5D]"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-slate-300 uppercase">
                    Client Feedback
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => cycleReview(-1)}
                      aria-label="Previous client feedback"
                      className="h-6 w-6 rounded-full border border-white/15 flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cycleReview(1)}
                      aria-label="Next client feedback"
                      className="h-6 w-6 rounded-full border border-white/15 flex items-center justify-center text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <p className="font-serif-editorial italic text-[20px] sm:text-[22px] leading-[1.32] text-white/95">
                {currentReview.quote}
              </p>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-[#6DBF5D]/20 border border-[#6DBF5D]/40 flex items-center justify-center text-[#6DBF5D] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-white truncate">
                    {currentReview.label}
                  </p>
                  <p className="text-[11.5px] text-slate-300/85 truncate">
                    {currentReview.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
