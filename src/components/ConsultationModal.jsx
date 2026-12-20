import { useEffect, useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  Video,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { submitConsultationBooking } from '../lib/supabase';

const TIME_SLOTS = ['09:30 GMT', '11:00 GMT', '14:00 GMT', '16:15 GMT'];

export default function ConsultationModal({ isOpen, onClose, initialSubject }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Accounting & Auditing Activities');
  const [date, setDate] = useState('2026-12-14');
  const [slot, setSlot] = useState(TIME_SLOTS[1]);
  const [notes, setNotes] = useState(initialSubject || '');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    try {
      await submitConsultationBooking({
        fullName: name,
        email,
        phone,
        servicePillar: service,
        preferredDate: date,
        preferredTime: slot,
        notes,
      });
      setBooked(true);
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to confirm booking right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setBooked(false);
    setSubmitError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a consultation"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09061A]/80 backdrop-blur-sm overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl bg-[#140F38] border border-white/15 text-white shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6DBF5D]">
              Complimentary 30-Min Discovery
            </p>
            <h3 className="text-xl font-semibold text-white mt-0.5">
              Book a Consultation
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="h-9 w-9 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {booked ? (
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto h-14 w-14 rounded-full bg-[#6DBF5D]/20 text-[#6DBF5D] flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-2xl font-semibold">Consultation Confirmed</h4>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
              We have reserved <strong className="text-white">{date}</strong> at{' '}
              <strong className="text-white">{slot}</strong> for{' '}
              <strong className="text-white">{name}</strong> with KS Accountants Ltd. A calendar
              invite will be sent to <strong className="text-[#B5E8AC]">{email}</strong>.
            </p>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-xs text-slate-300 text-left max-w-md mx-auto space-y-1">
              <p>
                <strong className="text-white">Focus:</strong> {service}
              </p>
              {notes && (
                <p>
                  <strong className="text-white">Scope Note:</strong> {notes}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] text-[#0E0A26] font-semibold text-sm px-7 py-3 cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-300 bg-white/[0.05] border border-white/10 rounded-xl px-3.5 py-2.5">
              <Video className="w-4 h-4 text-[#6DBF5D] shrink-0" />
              <span>Video or in-person consultation with a UK Chartered Accountant</span>
            </div>

            {submitError && (
              <div className="flex items-start gap-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 px-3.5 py-2.5 text-xs text-rose-200">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#6DBF5D]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.co.uk"
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#6DBF5D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  UK Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 7901828977"
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#6DBF5D]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Service Pillar
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl bg-[#0E0A26] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#6DBF5D]"
                >
                  <option>Accounting &amp; Auditing Activities</option>
                  <option>Bookkeeping Activities</option>
                  <option>Tax Consultancy</option>
                  <option>FD &amp; Growth Advisory</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#6DBF5D]" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#6DBF5D]"
                />
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#6DBF5D]" />
                  Preferred Time (UK)
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {TIME_SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`rounded-lg py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                        slot === s
                          ? 'bg-[#6DBF5D] text-[#0E0A26] border-[#6DBF5D]'
                          : 'bg-white/[0.04] text-slate-300 border-white/15 hover:border-white/30'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Brief Notes / Scope
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional: current cloud software, audit deadline, or tax query"
                className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#6DBF5D]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] disabled:opacity-60 text-[#0E0A26] font-semibold text-sm py-3.5 transition-colors cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{submitting ? 'Booking consultation...' : 'Confirm consultation'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
