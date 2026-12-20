import { MapPin, Award, Users, ShieldCheck } from 'lucide-react';
import { TEAM_MEMBERS, PRACTICE_INFO } from '../data/practiceData';

export default function TeamAndAbout({ onOpenBooking }) {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        {/* Practice Story & Key Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#23165E]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2E6E22]">
                About KS Accountants Ltd
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#16103B] leading-[1.12]">
              Rooted in West Drayton.{' '}
              <span className="font-serif-editorial italic font-normal text-[#2E6E22]">
                Built for borderless UK commerce.
              </span>
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Headquartered at{' '}
              <strong className="font-semibold text-[#16103B]">
                {PRACTICE_INFO.fullAddress}
              </strong>
              , KS Accountants Ltd combines traditional British Chartered rigor with
              cloud-powered operational speed. From Heathrow logistics operators and West London
              hospitality groups to nationwide digital agencies, our specialists keep your books
              spotless and your tax position resilient.
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-2xl bg-[#F5F6FA] border border-slate-200 px-4 py-3 text-xs sm:text-sm text-slate-700">
              <MapPin className="w-4 h-4 text-[#2E6E22] shrink-0" />
              <span>{PRACTICE_INFO.fullAddress}</span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              {
                icon: Award,
                stat: '99.4%',
                label: 'On-time HMRC & Companies House filings',
              },
              {
                icon: Users,
                stat: '340+',
                label: 'Active UK SME & director clients',
              },
              {
                icon: ShieldCheck,
                stat: '< 24h',
                label: 'Guaranteed partner & adviser response SLA',
              },
              {
                icon: MapPin,
                stat: '100%',
                label: 'UK-based qualified accounting & tax team',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-3xl bg-[#F5F6FA] border border-slate-200/80 p-5 sm:p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#2E6E22] mb-4">
                    <Icon className="w-4 h-4" />
                  </span>
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#16103B]">
                    {card.stat}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-snug">
                    {card.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div id="team" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-[#23165E]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2E6E22]">
                  Leadership &amp; Specialists
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#16103B]">
                Dedicated UK experts,{' '}
                <span className="font-serif-editorial italic font-normal text-[#2E6E22]">
                  not call centres.
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking('Partner Introduction Call')}
              className="self-start sm:self-auto rounded-full border border-slate-300 hover:border-[#23165E] px-5 py-2.5 text-[13px] font-semibold text-[#16103B] transition-colors cursor-pointer"
            >
              Meet a partner on video
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-3xl bg-[#F5F6FA] border border-slate-200/90 p-6 flex flex-col justify-between hover:bg-white hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="h-12 w-12 rounded-2xl bg-[#23165E] text-[#6DBF5D] font-bold text-sm flex items-center justify-center">
                      {member.initials}
                    </div>
                    <span className="text-[10.5px] font-semibold text-[#2E6E22] bg-[#ECF7EA] px-2.5 py-1 rounded-full">
                      {member.credentials.split('·')[0].trim()}
                    </span>
                  </div>

                  <h3 className="text-[17px] font-semibold text-[#16103B]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-semibold text-[#2E6E22]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-slate-200/70 text-[11.5px] font-medium text-slate-500">
                  {member.credentials}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
