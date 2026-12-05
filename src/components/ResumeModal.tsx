import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  EXPERIENCE_ITEMS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  open,
  onClose,
  onDownloadPdf,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const exp = EXPERIENCE_ITEMS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1320]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#111C2E]"
          >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#1B365D] px-6 py-4 text-white dark:border-slate-800">
              <div>
                <h3 id="resume-modal-title" className="font-display text-lg font-bold">
                  Resume Preview — {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs text-slate-300">
                  {PERSONAL_INFO.role} • {PERSONAL_INFO.experience}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C5A059] px-3.5 py-1.5 text-xs font-semibold text-[#0B1320] transition hover:bg-[#D9BC7F]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Sheet Content */}
            <div className="overflow-y-auto p-6 text-sm text-[#333333] dark:text-slate-200 sm:p-8">
              <div className="border-b-2 border-[#1B365D] pb-4 dark:border-[#C5A059]">
                <h4 className="font-display text-2xl font-extrabold text-[#1B365D] dark:text-white">
                  {PERSONAL_INFO.name}
                </h4>
                <p className="font-semibold text-[#8F6D2F] dark:text-[#C5A059]">
                  {PERSONAL_INFO.headlineTitle} ({PERSONAL_INFO.experience} Experience)
                </p>
                <p className="mt-1.5 font-mono text-xs text-[#5A6577] dark:text-slate-400">
                  {PERSONAL_INFO.location} • {PERSONAL_INFO.email} • {PERSONAL_INFO.phone} •{' '}
                  {PERSONAL_INFO.linkedinUrl}
                </p>
              </div>

              <div className="mt-5">
                <h5 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                  Professional Summary
                </h5>
                <p className="mt-1.5 leading-relaxed">{PERSONAL_INFO.heroIntro}</p>
              </div>

              <div className="mt-5">
                <h5 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                  Technical Skills
                </h5>
                <div className="mt-2 space-y-1.5 text-xs">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id}>
                      <strong className="text-[#1B365D] dark:text-white">{cat.title}:</strong>{' '}
                      {cat.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {exp && (
                <div className="mt-5">
                  <h5 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                    Experience
                  </h5>
                  <p className="mt-1.5 font-semibold text-[#1B365D] dark:text-white">
                    {exp.role} — {exp.company}
                  </p>
                  <p className="text-xs text-[#5A6577] dark:text-slate-400">
                    {exp.location} | {exp.duration}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5">
                <h5 className="font-display text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                  Projects Tested
                </h5>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-lg border border-slate-200 bg-[#F8F9FA] p-2.5 text-xs dark:border-slate-800 dark:bg-[#0B1320]"
                    >
                      <p className="font-bold text-[#1B365D] dark:text-white">
                        {project.name} – {project.subtitle}
                      </p>
                      <p className="mt-0.5 text-[#5A6577] dark:text-slate-400">
                        {project.modules.slice(0, 4).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
