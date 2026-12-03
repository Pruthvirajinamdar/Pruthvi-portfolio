import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ResumePreviewModal from './ResumePreviewModal';

interface ResumeSectionProps {
  onDownloadResume: () => void;
  downloadedRecently: boolean;
}

export default function ResumeSection({
  onDownloadResume,
  downloadedRecently,
}: ResumeSectionProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section id="resume" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#0F1420] via-[#0F1218] to-[#0B0E14] p-8 sm:p-12"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-sm font-medium text-blue-400">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Download my full engineering resume.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Includes my academic record in Computer Science &amp; Engineering (AI &amp; ML) at{' '}
                {PROFILE.university}, technical proficiencies across C, Python, Java, React, and
                MySQL, and architecture notes for all featured projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {downloadedRecently ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Resume Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/15 bg-[#07090D]/60 px-5 py-3 text-sm font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>Preview</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumePreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        onDownload={onDownloadResume}
      />
    </section>
  );
}
