import { useState } from 'react';
import { CalendarDays, BookOpen, ArrowUpRight } from 'lucide-react';
import { COMPLIANCE_DATES, RESOURCES } from '../data/practiceData';

const CATEGORIES = ['All', 'Limited Company', 'Self-Assessment', 'VAT & MTD', 'Employer / PAYE'];

export default function TaxCalendarResources({ onReadArticle }) {
  const [selectedCat, setSelectedCat] = useState('All');

  const filteredDates =
    selectedCat === 'All'
      ? COMPLIANCE_DATES
      : COMPLIANCE_DATES.filter((d) => d.category === selectedCat);

  return (
    <section id="resources" className="bg-[#F5F6FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        {/* Part 1: UK Tax & Compliance Calendar */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-9">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-[#23165E]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2E6E22]">
                  UK Statutory Compliance Tracker
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#16103B]">
                Never miss an HMRC or{' '}
                <span className="font-serif-editorial italic font-normal text-[#2E6E22]">
                  Companies House
                </span>{' '}
                deadline.
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedCat === cat
                      ? 'bg-[#23165E] text-white border-[#23165E]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDates.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E6E22] bg-[#ECF7EA] px-3 py-1 rounded-full">
                    <CalendarDays className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-[16px] font-semibold text-[#16103B] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Client Guides & Briefings */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-[#23165E]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2E6E22]">
                  Technical Briefings &amp; Insights
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#16103B]">
                Practical guidance for{' '}
                <span className="font-serif-editorial italic font-normal text-[#2E6E22]">
                  UK business owners.
                </span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESOURCES.map((article) => (
              <article
                key={article.id}
                className="group rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between hover:border-[#6DBF5D] hover:shadow-xl hover:shadow-slate-900/[0.04] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 mb-4">
                    <span className="uppercase tracking-wider text-[#2E6E22]">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#16103B] leading-snug group-hover:text-[#23165E] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-slate-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400">{article.date}</span>
                  <button
                    type="button"
                    onClick={() => onReadArticle(article)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#16103B] hover:text-[#2E6E22] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read briefing</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
