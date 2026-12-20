import {
  FileCheck2,
  BookOpenCheck,
  Scale,
  Compass,
  Check,
  ArrowUpRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { SERVICES } from '../data/practiceData';

const ICONS = {
  'accounting-auditing': FileCheck2,
  bookkeeping: BookOpenCheck,
  'tax-consultancy': Scale,
  'fractional-advisory': Compass,
};

export default function ServicesSection({
  activeServiceId,
  onSelectService,
  onBookService,
}) {
  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];
  const ActiveIcon = ICONS[activeService.id] || FileCheck2;

  return (
    <section id="services" className="bg-[#F5F6FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#23165E]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2E6E22]">
                Practice Capabilities
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] text-[#16103B] leading-[1.1]">
              End-to-end financial clarity,{' '}
              <span className="font-serif-editorial italic font-normal text-[#2E6E22]">
                built around your business.
              </span>
            </h2>
          </div>
          <p className="text-[15px] text-slate-600 max-w-md leading-relaxed">
            Select a core discipline below to inspect deliverables, UK statutory standards, and
            turnaround commitments—or combine them into a unified UK finance team.
          </p>
        </div>

        {/* Interactive Service Selector Tabs */}
        <div
          role="tablist"
          aria-label="Accountancy Services"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id];
            const isActive = service.id === activeService.id;
            return (
              <button
                key={service.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectService(service.id)}
                className={`group text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#23165E] text-white border-[#23165E] shadow-xl shadow-[#23165E]/20'
                    : 'bg-white text-slate-800 border-slate-200/90 hover:border-[#6DBF5D] hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#6DBF5D] text-[#0E0A26]'
                        : 'bg-[#ECF7EA] text-[#2E6E22] group-hover:bg-[#6DBF5D]/25'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    className={`text-[10px] font-bold tracking-[0.16em] px-2.5 py-1 rounded-full ${
                      isActive
                        ? 'bg-white/12 text-[#B5E8AC]'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {service.tag}
                  </span>
                </div>
                <h3
                  className={`text-[16px] font-semibold leading-snug ${
                    isActive ? 'text-white' : 'text-[#16103B]'
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`mt-1.5 text-[12.5px] leading-relaxed ${
                    isActive ? 'text-indigo-200' : 'text-slate-500'
                  }`}
                >
                  {service.engagementModel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Service Deep-Dive Card */}
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/[0.04] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Overview Panel */}
            <div className="lg:col-span-5 bg-[#191246] text-white p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#6DBF5D]/15 blur-3xl"
              />
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#B5E8AC] mb-6">
                  <ActiveIcon className="w-3.5 h-3.5 text-[#6DBF5D]" />
                  <span>{activeService.badge}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {activeService.title}
                </h3>
                <p className="mt-2 font-serif-editorial italic text-xl text-[#B5E8AC]">
                  {activeService.subtitle}
                </p>
                <p className="mt-4 text-[14.5px] leading-relaxed text-indigo-100/85">
                  {activeService.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                <div className="flex items-start gap-2.5 text-[13px] text-indigo-100">
                  <Clock className="w-4 h-4 text-[#6DBF5D] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">SLA:</strong>{' '}
                    {activeService.turnaround}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-[13px] text-indigo-100">
                  <Sparkles className="w-4 h-4 text-[#6DBF5D] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">Ideal for:</strong>{' '}
                    {activeService.idealFor}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Deliverables Checklist Panel */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    Included Scope &amp; Deliverables
                  </h4>
                  <span className="text-xs font-bold text-[#23165E] bg-[#ECF7EA] border border-[#6DBF5D]/35 px-3.5 py-1.5 rounded-full">
                    {activeService.engagementModel}
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  {activeService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 h-5 w-5 rounded-full bg-[#ECF7EA] text-[#2E6E22] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      <span className="text-[14px] leading-snug text-slate-700 font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Clear written scope agreed upfront · UK Companies House &amp; HMRC authorised agent
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onBookService(activeService.title)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#23165E] hover:bg-[#31217E] text-white px-5 py-2.5 text-[13px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>Discuss {activeService.shortTitle}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#6DBF5D]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
