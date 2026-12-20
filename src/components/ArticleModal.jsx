import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

export default function ArticleModal({ article, onClose, onBook }) {
  useEffect(() => {
    if (!article) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09061A]/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white text-[#16103B] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#140F38] text-white px-6 sm:px-8 py-6 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#6DBF5D] mb-2">
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
              {article.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close briefing"
            className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-4">
          {article.body.map((paragraph, index) => (
            <p key={index} className="text-[15px] leading-relaxed text-slate-700">
              {paragraph}
            </p>
          ))}

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Published by KS Accountants Ltd · West Drayton, UK
            </span>
            <button
              type="button"
              onClick={() => {
                const title = article.title;
                onClose();
                onBook(`Follow-up on: ${title}`);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#23165E] hover:bg-[#31217E] text-white px-5 py-2.5 text-xs font-semibold cursor-pointer"
            >
              <span>Discuss this with an adviser</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#6DBF5D]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
