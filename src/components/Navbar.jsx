import { useState, useEffect } from 'react';
import {
  Phone,
  ArrowUpRight,
  Lock,
  ChevronDown,
  Menu,
  X,
  FileCheck2,
  BookOpenCheck,
  Scale,
  Compass,
} from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';

const SERVICE_MENU = [
  {
    id: 'accounting-auditing',
    label: 'Accounting & Auditing',
    desc: 'Statutory accounts, FRS 102 & independent audits',
    icon: FileCheck2,
  },
  {
    id: 'bookkeeping',
    label: 'Bookkeeping Activities',
    desc: 'Daily cloud ledgers, VAT & UK payroll',
    icon: BookOpenCheck,
  },
  {
    id: 'tax-consultancy',
    label: 'Tax Consultancy',
    desc: 'CT600, Self-Assessment, R&D & HMRC advisory',
    icon: Scale,
  },
  {
    id: 'fractional-advisory',
    label: 'FD & Growth Advisory',
    desc: 'Cash-flow modelling & boardroom reporting',
    icon: Compass,
  },
];

export default function Navbar({
  onOpenBooking,
  onOpenPortal,
  onSelectService,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = (id, serviceId) => {
    setServicesOpen(false);
    setMobileOpen(false);
    if (serviceId && onSelectService) {
      onSelectService(serviceId);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled
          ? 'bg-[#0E0A26]/92 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/25'
          : 'bg-gradient-to-b from-[#0E0A26]/88 via-[#0E0A26]/45 to-transparent'
        }`}
    >
      {/* Top utility micro-bar */}
      <div className="hidden md:block border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-8 flex items-center justify-between text-[11px] tracking-wide text-slate-300/85">
          <span className="truncate">
            5 Wykeham Close, Sipson, West Drayton, UB7 0LH · UK Accountancy &amp; Tax Practice
          </span>
          <div className="flex items-center gap-5 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-slate-300/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6DBF5D]" />
              UK Chartered &amp; Tax Advisory
            </span>
            <button
              type="button"
              onClick={onOpenPortal}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#6DBF5D] transition-colors cursor-pointer font-medium"
            >
              <Lock className="w-3 h-3 text-[#6DBF5D]" />
              Secure client portal
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* KS Accountants Ltd Logo (standalone graphic, no side text) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center rounded-xl bg-white px-2.5 py-1.5 shadow-md shrink-0 transition-transform hover:scale-[1.02]"
          aria-label={PRACTICE_INFO.name}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/ks-logo.png`}
            alt={PRACTICE_INFO.name}
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </a>

        {/* Desktop Centered Glass Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 glass-pill rounded-full px-3 py-1.5 shadow-lg shadow-black/25 relative"
        >
          <button
            type="button"
            onClick={() => navigateTo('about')}
            className="px-3.5 py-1.5 text-[13px] font-medium text-slate-200 hover:text-white rounded-full hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            About
          </button>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-[13px] font-medium text-slate-200 hover:text-white rounded-full hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#6DBF5D] transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2.5 w-80 z-50">
                <div className="rounded-2xl bg-[#140F38]/98 backdrop-blur-2xl border border-white/15 p-2 shadow-2xl shadow-black/50">
                  {SERVICE_MENU.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigateTo('services', item.id)}
                        className="w-full text-left flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.08] transition-colors cursor-pointer group"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6DBF5D]/15 text-[#6DBF5D] group-hover:bg-[#6DBF5D] group-hover:text-[#0E0A26] transition-colors">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span>
                          <span className="block text-[13px] font-semibold text-white">
                            {item.label}
                          </span>
                          <span className="block text-[11.5px] text-slate-400 leading-snug mt-0.5">
                            {item.desc}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateTo('workflow')}
            className="px-3.5 py-1.5 text-[13px] font-medium text-slate-200 hover:text-white rounded-full hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            Our Process
          </button>
          <button
            type="button"
            onClick={() => navigateTo('team')}
            className="px-3.5 py-1.5 text-[13px] font-medium text-slate-200 hover:text-white rounded-full hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            Our Team
          </button>
          <button
            type="button"
            onClick={() => navigateTo('resources')}
            className="px-3.5 py-1.5 text-[13px] font-medium text-slate-200 hover:text-white rounded-full hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            Tax Dates &amp; Guides
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PRACTICE_INFO.phoneHref}
            aria-label={`Call ${PRACTICE_INFO.phone}`}
            title={`Call ${PRACTICE_INFO.phone}`}
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full glass-pill text-slate-200 hover:text-[#6DBF5D] hover:border-[#6DBF5D]/50 transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] text-[#0E0A26] font-semibold text-[13px] px-4 sm:px-5 py-2.5 shadow-lg shadow-black/25 transition-all cursor-pointer"
          >
            <span>Book a consultation</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full glass-pill text-white hover:border-[#6DBF5D]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E0A26]/98 backdrop-blur-2xl border-t border-white/10 px-5 py-6 space-y-5 max-h-[calc(100vh-70px)] overflow-y-auto">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6DBF5D] px-2 pb-1">
              Core Services
            </p>
            {SERVICE_MENU.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo('services', item.id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-slate-100 hover:bg-white/[0.06] cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-[#6DBF5D]" />
                  <div>
                    <span className="block text-sm font-semibold">{item.label}</span>
                    <span className="block text-xs text-slate-400">{item.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/10 pt-4 grid grid-cols-2 gap-2">
            {[
              ['About Practice', 'about'],
              ['Our Process', 'workflow'],
              ['Our Team', 'team'],
              ['Tax Calendar', 'resources'],
              ['Contact & Office', 'contact'],
            ].map(([label, target]) => (
              <button
                key={target}
                type="button"
                onClick={() => navigateTo(target)}
                className="px-3 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] text-left text-sm font-medium text-slate-200 cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPortal();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 py-2.5 px-4 text-sm font-medium text-white hover:bg-white/[0.06] cursor-pointer"
            >
              <Lock className="w-4 h-4 text-[#6DBF5D]" />
              Secure Client Portal
            </button>
            <a
              href={PRACTICE_INFO.phoneHref}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 py-2.5 px-4 text-sm font-medium text-white hover:bg-white/[0.06]"
            >
              <Phone className="w-4 h-4 text-[#6DBF5D]" />
              {PRACTICE_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
