import { useEffect, useState } from 'react';
import { X, Lock, FileText, UploadCloud, CheckCircle2, Shield } from 'lucide-react';

export default function ClientPortalModal({ isOpen, onClose }) {
  const [tab, setTab] = useState('preview');
  const [email, setEmail] = useState('');
  const [uploadedDemo, setUploadedDemo] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Secure Client Portal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09061A]/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-[#140F38] border border-white/15 text-white shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-xl bg-[#6DBF5D]/15 text-[#6DBF5D] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">
                KS Accountants Ltd Client Portal
              </h3>
              <p className="text-xs text-slate-400">
                256-bit TLS Encrypted · UK GDPR Compliant Vault
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close portal"
            className="h-9 w-9 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 sm:px-8 pt-5 flex gap-2 border-b border-white/10 pb-4">
          <button
            type="button"
            onClick={() => setTab('preview')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
              tab === 'preview'
                ? 'bg-[#6DBF5D] text-[#0E0A26]'
                : 'bg-white/[0.05] text-slate-300'
            }`}
          >
            Interactive Portal Tour
          </button>
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
              tab === 'login'
                ? 'bg-[#6DBF5D] text-[#0E0A26]'
                : 'bg-white/[0.05] text-slate-300'
            }`}
          >
            Client Sign-In
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {tab === 'preview' ? (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Q3 MTD VAT Return', status: 'Filed with HMRC', ok: true },
                  { label: 'Statutory Audit PBC', status: '4 / 5 Docs Ready', ok: false },
                  { label: 'CT600 Tax Computation', status: 'Approved by Director', ok: true },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-4"
                  >
                    <FileText className="w-4 h-4 text-[#6DBF5D] mb-2" />
                    <p className="text-xs font-semibold text-white">{item.label}</p>
                    <p
                      className={`mt-1 text-[11px] font-medium ${
                        item.ok ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      {item.status}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.03] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <UploadCloud className="w-6 h-6 text-[#6DBF5D] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {uploadedDemo
                        ? 'Sample_Bank_Statement_Nov2026.pdf encrypted & queued'
                        : 'Try secure document drop'}
                    </p>
                    <p className="text-xs text-slate-400">
                      Clients upload bank statements, signed audit packs, and HMRC letters here.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setUploadedDemo((v) => !v)}
                  className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white shrink-0 cursor-pointer"
                >
                  {uploadedDemo ? 'Reset demo' : 'Simulate upload'}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setTab('preview');
              }}
              className="space-y-4 max-w-md mx-auto py-2"
            >
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Shield className="w-4 h-4 text-[#6DBF5D]" />
                <span>Existing clients sign in with two-factor authentication.</span>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Registered Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="director@company.co.uk"
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#6DBF5D]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Passcode
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#6DBF5D]"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6DBF5D] hover:bg-[#82CE73] text-[#0E0A26] font-semibold text-sm py-3 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Enter Demo Workspace</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
