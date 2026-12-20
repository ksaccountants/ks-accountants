import { useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  CheckCircle2,
  Send,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { FAQS, PRACTICE_INFO } from '../data/practiceData';
import { submitContactInquiry } from '../lib/supabase';

export default function FaqAndContact() {
  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Accounting & Auditing Activities',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    try {
      await submitContactInquiry({
        fullName: formState.name,
        email: formState.email,
        companyName: formState.company,
        serviceNeeded: formState.service,
        message: formState.message,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to save your enquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=5+Wykeham+Close,+Sipson,+West+Drayton,+UB7+0LH,+UK';

  return (
    <section id="contact" className="bg-[#F5F6FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        {/* FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#23165E]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2E6E22]">
                Common Questions
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#16103B]">
              Clear answers before{' '}
              <span className="font-serif-editorial italic font-normal text-[#2E6E22]">
                you switch.
              </span>
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
              Moving to KS Accountants Ltd is straightforward. Here is what UK business owners
              most often ask us.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-[15.5px] font-semibold text-[#16103B]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2E6E22] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-[14px] leading-relaxed text-slate-600 border-t border-slate-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact & West Drayton Practice Card */}
        <div className="rounded-3xl bg-[#140F38] text-white overflow-hidden shadow-2xl shadow-[#140F38]/25">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Office Info */}
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-6 bg-[#6DBF5D]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6DBF5D]">
                    West Drayton Practice · UK-Wide Advisory
                  </span>
                </div>
                <h2 className="text-3xl font-semibold tracking-tight text-white">
                  Speak directly with a{' '}
                  <span className="font-serif-editorial italic font-normal text-[#B5E8AC]">
                    qualified adviser.
                  </span>
                </h2>
                <p className="mt-3 text-[14.5px] text-slate-300 leading-relaxed">
                  Reach our Sipson, West Drayton team by video, phone, or encrypted message—or
                  arrange an in-person review near Heathrow.
                </p>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="h-9 w-9 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0 text-[#6DBF5D]">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Registered Office</p>
                      <p className="text-slate-300 mt-0.5 leading-relaxed">
                        {PRACTICE_INFO.addressLine1}
                        <br />
                        {PRACTICE_INFO.addressLine2}
                      </p>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 mt-1.5 text-xs font-semibold text-[#6DBF5D] hover:underline"
                      >
                        View on Google Maps
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="h-9 w-9 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0 text-[#6DBF5D]">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Telephone</p>
                      <a
                        href={PRACTICE_INFO.phoneHref}
                        className="text-slate-300 hover:text-[#6DBF5D] transition-colors mt-0.5 block"
                      >
                        {PRACTICE_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="h-9 w-9 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0 text-[#6DBF5D]">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href={`mailto:${PRACTICE_INFO.email}`}
                        className="text-slate-300 hover:text-[#6DBF5D] transition-colors mt-0.5 block"
                      >
                        {PRACTICE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="h-9 w-9 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0 text-[#6DBF5D]">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Practice Hours</p>
                      <p className="text-slate-300 mt-0.5">{PRACTICE_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 bg-[#1D154D]">
              {submitted ? (
                <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center px-4">
                  <div className="h-14 w-14 rounded-full bg-[#6DBF5D]/20 text-[#6DBF5D] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">
                    Enquiry saved &amp; received
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 max-w-md leading-relaxed">
                    Thank you, <strong className="text-white">{formState.name}</strong>. A
                    qualified adviser at KS Accountants Ltd will reply to{' '}
                    <strong className="text-[#B5E8AC]">{formState.email}</strong> within one
                    business day regarding{' '}
                    <strong className="text-white">{formState.service}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        company: '',
                        service: 'Accounting & Auditing Activities',
                        message: '',
                      });
                    }}
                    className="mt-6 rounded-full border border-white/20 hover:border-[#6DBF5D] px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    Send a direct message
                  </h3>
                  <p className="text-xs text-slate-300/80 mb-5">
                    Protected &amp; confidential · Response within 24 hours on UK business days
                  </p>

                  {submitError && (
                    <div className="flex items-start gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-3 text-xs text-rose-200">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-white/[0.07] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#6DBF5D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="you@company.co.uk"
                        className="w-full rounded-xl bg-white/[0.07] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#6DBF5D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5">
                        Company / Trading Name
                      </label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, company: e.target.value }))
                        }
                        placeholder="Optional"
                        className="w-full rounded-xl bg-white/[0.07] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#6DBF5D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-200 mb-1.5">
                        Primary Service Needed
                      </label>
                      <select
                        value={formState.service}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, service: e.target.value }))
                        }
                        className="w-full rounded-xl bg-[#140F38] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#6DBF5D]"
                      >
                        <option value="Accounting & Auditing Activities">
                          Accounting &amp; Auditing Activities
                        </option>
                        <option value="Bookkeeping Activities">Bookkeeping Activities</option>
                        <option value="Tax Consultancy">Tax Consultancy</option>
                        <option value="Full Finance & Tax Package">
                          Full Finance &amp; Tax Package
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5">
                      How can we assist? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Tell us about your year-end dates, current software (Xero/QBO/Sage), or tax question..."
                      className="w-full rounded-xl bg-white/[0.07] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#6DBF5D]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] disabled:opacity-60 text-[#0E0A26] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>{submitting ? 'Saving enquiry...' : 'Submit enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
