import { ShieldCheck } from 'lucide-react';

export default function TrustBar() {
  return (
    <section
      aria-label="Accreditations and cloud certifications"
      className="bg-[#140F38] border-t border-white/10 border-b border-b-white/[0.08] py-5 sm:py-6"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Left Accreditation Summary */}
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="h-9 w-9 rounded-full border border-white/15 bg-white/[0.05] flex items-center justify-center shrink-0 text-[#6DBF5D]">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[13.5px] font-semibold text-white">
              Accredited, certified &amp; insured
            </p>
            <p className="text-[12px] text-slate-400">
              UK Chartered Accountants &amp; Tax Advisers · Certified on the cloud platforms you use
            </p>
          </div>
        </div>

        {/* Right Platform & Regulatory Badges (matching reference trust bar) */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* ICAEW / ACCA Styled Badge */}
          <div className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/10 px-3.5 py-2">
            <span className="text-[13px] font-extrabold tracking-tight text-white">
              ICAEW<span className="text-[#6DBF5D]">.</span>
            </span>
            <span className="text-[10px] leading-tight text-slate-300 border-l border-white/15 pl-2">
              Chartered
              <br />
              Practice
            </span>
          </div>

          {/* HMRC MTD Badge */}
          <div className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/10 px-3.5 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="text-[11.5px] font-bold tracking-wide text-white">
              HMRC MTD
            </span>
          </div>

          {/* Xero Certified Partner */}
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#13B5EA]/15 border border-[#13B5EA]/35 px-3.5 py-2">
            <span className="h-6 w-6 rounded-full bg-[#13B5EA] text-white text-[10px] font-extrabold flex items-center justify-center">
              xero
            </span>
            <span className="text-[11.5px] font-semibold text-slate-100">
              Gold Partner
            </span>
          </div>

          {/* QuickBooks ProAdvisor */}
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#2CA01C]/15 border border-[#2CA01C]/35 px-3.5 py-2">
            <span className="h-6 w-6 rounded-full bg-[#2CA01C] text-white text-[10px] font-extrabold flex items-center justify-center">
              qb
            </span>
            <span className="text-[11.5px] font-semibold text-slate-100">
              ProAdvisor
            </span>
          </div>

          {/* Sage & Dext */}
          <div className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/10 px-3.5 py-2">
            <span className="text-[11.5px] font-bold text-[#00D639]">Sage</span>
            <span className="text-slate-500">·</span>
            <span className="text-[11.5px] font-bold text-[#FF7A59]">Dext</span>
          </div>
        </div>
      </div>
    </section>
  );
}
