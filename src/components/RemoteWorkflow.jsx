import { useState } from 'react';
import { Laptop, Shield, CheckCircle2 } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/practiceData';

export default function RemoteWorkflow({ onOpenBooking, onOpenPortal }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="workflow" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Visual Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/15 border border-slate-200/80">
              <img
                src="/images/remote-advisory.jpg"
                alt="Financial dashboard and UK advisory desk"
                className="w-full h-[360px] sm:h-[440px] object-cover"
              />
            </div>

            {/* Subtle 3-pill highlight strip + Portal link */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Laptop, label: 'Live Xero & QBO' },
                { icon: Shield, label: 'ISO-grade Vault' },
                { icon: CheckCircle2, label: 'HMRC Authorised' },
              ].map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="rounded-2xl bg-[#F5F6FA] border border-slate-200/80 px-3 py-3 flex items-center justify-center gap-2 text-center"
                  >
                    <Icon className="w-4 h-4 text-[#2E6E22] shrink-0" />
                    <span className="text-[12px] font-semibold text-[#16103B]">
                      {badge.label}
                    </span>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={onOpenPortal}
                className="rounded-2xl bg-[#23165E] hover:bg-[#31217E] text-white px-3 py-3 text-[12px] font-semibold transition-colors cursor-pointer"
              >
                Client Portal →
              </button>
            </div>
          </div>

          {/* Right Interactive 3-Step Process */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#23165E]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2E6E22]">
                How Our Onboarding Works
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#16103B] leading-[1.12]">
              Built for modern UK directors who value{' '}
              <span className="font-serif-editorial italic font-normal text-[#2E6E22]">
                speed &amp; clarity.
              </span>
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Operating from Sipson, West Drayton—minutes from Heathrow—KS Accountants Ltd serves
              ambitious businesses across the UK through a streamlined paperless workflow. No
              couriered folders, no chasing callbacks.
            </p>

            <div className="mt-8 space-y-3.5">
              {WORKFLOW_STEPS.map((item, idx) => {
                const selected = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#23165E] text-white border-[#23165E] shadow-lg shadow-[#23165E]/15'
                        : 'bg-[#F5F6FA] text-slate-800 border-slate-200 hover:border-[#6DBF5D]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-xs font-extrabold tracking-widest px-2.5 py-1 rounded-lg shrink-0 ${
                          selected
                            ? 'bg-[#6DBF5D] text-[#0E0A26]'
                            : 'bg-white border border-slate-200 text-[#23165E]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3
                            className={`text-[16px] font-semibold ${
                              selected ? 'text-white' : 'text-[#16103B]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <span
                            className={`text-[11px] font-medium ${
                              selected ? 'text-[#B5E8AC]' : 'text-slate-500'
                            }`}
                          >
                            {item.detail}
                          </span>
                        </div>
                        <p
                          className={`mt-2 text-[13.5px] leading-relaxed ${
                            selected ? 'text-indigo-100/85' : 'text-slate-600'
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenBooking('48-Hour Practice Switch Consultation')}
                className="inline-flex items-center gap-2 rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] text-[#0E0A26] font-semibold text-[14px] px-6 py-3 transition-colors cursor-pointer"
              >
                Start your 48-hour switch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
