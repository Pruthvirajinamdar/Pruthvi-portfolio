import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export default function ResumePreviewModal({
  isOpen,
  onClose,
  onDownload,
}: ResumePreviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0F1218] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <h3 id="resume-preview-title" className="font-display text-2xl font-semibold text-white">
              {PROFILE.name}
            </h3>
            <p className="mt-1 text-sm text-blue-400">
              {PROFILE.degree} · {PROFILE.university}, Bengaluru
            </p>
            <p className="mt-2 text-xs text-zinc-400">
              {PROFILE.email} · {PROFILE.githubHandle} · {PROFILE.linkedinHandle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-zinc-300 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-7">
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Education</h4>
            <p className="mt-2 text-sm font-medium text-white">
              REVA University, Bengaluru — {PROFILE.degree}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Coursework: Data Structures &amp; Algorithms, Machine Learning, Database Management Systems, Object-Oriented Programming, Web Technologies
            </p>
          </div>

          <div className="border-t border-white/[0.07] pt-6">
            <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Technical Skills</h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-200">
              {SKILLS.map((s) => s.name).join(' · ')}
            </p>
          </div>

          <div className="border-t border-white/[0.07] pt-6">
            <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Projects</h4>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{project.title}</p>
                    <p className="text-xs text-blue-400">{project.stack.join(' · ')}</p>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{project.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-6">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onDownload}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
