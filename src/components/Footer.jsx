import { useState } from 'react';
import { ArrowUpRight, Lock, Check, Loader2 } from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';
import { subscribeNewsletter } from '../lib/supabase';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenBooking, onOpenPortal }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubmitting(true);
    setErrorMsg('');

    try {
      await subscribeNewsletter(newsletterEmail.trim());
      setSubscribed(true);
      setNewsletterEmail('');
    } catch (err) {
      setErrorMsg(err?.message || 'Subscription failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0E0A26] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column (logo only, no duplicate side text) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm">
              <img
                src={`${import.meta.env.BASE_URL}images/ks-logo.png`}
                alt={PRACTICE_INFO.name}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              UK accounting &amp; auditing activities, bookkeeping activities, and proactive tax
              consultancy.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {PRACTICE_INFO.fullAddress}
              <br />
              {PRACTICE_INFO.phone} · {PRACTICE_INFO.email}
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-[#6DBF5D] transition-colors">
                  Accounting &amp; Auditing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#6DBF5D] transition-colors">
                  Bookkeeping Activities
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#6DBF5D] transition-colors">
                  Tax Consultancy
                </a>
              </li>
            </ul>
          </div>

          {/* Practice Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Practice
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#about" className="hover:text-[#6DBF5D] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-[#6DBF5D] transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-[#6DBF5D] transition-colors">
                  Leadership Team
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-[#6DBF5D] transition-colors">
                  UK Tax Calendar
                </a>
              </li>
            </ul>
          </div>

          {/* Briefing Newsletter & Portal */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              UK Tax &amp; Budget Briefings
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive concise HMRC deadline reminders and UK Budget tax summaries once a month.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#6DBF5D]/15 border border-[#6DBF5D]/35 px-4 py-2.5 text-xs font-semibold text-[#B5E8AC]">
                <Check className="w-4 h-4 text-[#6DBF5D]" />
                <span>Subscribed to monthly UK tax briefings.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email for tax briefings"
                    className="flex-1 min-w-0 rounded-full bg-white/[0.06] border border-white/15 px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#6DBF5D]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] disabled:opacity-60 text-[#0E0A26] font-semibold text-xs px-4 py-2.5 shrink-0 transition-colors cursor-pointer"
                  >
                    {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Subscribe</span>
                  </button>
                </div>
                {errorMsg && <p className="text-[11px] text-rose-300">{errorMsg}</p>}
              </form>
            )}

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#6DBF5D] cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-[#6DBF5D]" />
                Client Portal
              </button>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#6DBF5D] hover:underline cursor-pointer"
              >
                Book consultation
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {CURRENT_YEAR} {PRACTICE_INFO.name}. All rights reserved.
          </p>
          <p>{PRACTICE_INFO.icawNote}</p>
        </div>
      </div>
    </footer>
  );
}
