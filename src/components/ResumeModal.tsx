import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  hasPdfAsset: boolean;
}

export function ResumeModal({ open, onClose, hasPdfAsset }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm print:bg-white print:p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#1B1424] shadow-2xl print:max-h-none print:border-none print:bg-white print:text-black print:shadow-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#100D17] px-5 py-4 print:hidden">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#FF8066]">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h3 id="resume-modal-title" className="font-display text-base font-semibold text-[#FFF1EB]">
                    Resume — {PROFILE.name}
                  </h3>
                  <p className="text-xs text-[#B2A0B8]">
                    {hasPdfAsset
                      ? 'Ready to download PDF or print formatted summary'
                      : 'Formatted resume sheet · Save as PDF via Print or add public/resume.pdf'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {hasPdfAsset ? (
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Kesamsetty_Sai_Lokesh_Resume.pdf"
                    className="btn-platinum inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="btn-obsidian inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-[#FF8066] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save as PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#241B2D] text-[#B2A0B8] hover:border-[#FF8066]/45 hover:text-[#FFF1EB] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div className="overflow-y-auto p-6 sm:p-8 text-sm text-[#DECBD9] space-y-6 print:overflow-visible print:text-zinc-900">
              <div className="border-b border-white/[0.08] pb-5 print:border-zinc-300">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[#FFF1EB] print:text-black">
                  {PROFILE.name}
                </h1>
                <p className="mt-1 text-sm font-medium text-[#FF8066] print:text-blue-700">
                  {PROFILE.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#B2A0B8] print:text-zinc-700">
                  <span>{PROFILE.email}</span>
                  <span>{PROFILE.phone}</span>
                  <span>{PROFILE.location}</span>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#F4E4DF] hover:text-[#FF8066] hover:underline print:text-blue-700"
                  >
                    GitHub <ExternalLink className="h-3 w-3 print:hidden" />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#F4E4DF] hover:text-[#FF8066] hover:underline print:text-blue-700"
                  >
                    LinkedIn <ExternalLink className="h-3 w-3 print:hidden" />
                  </a>
                </div>
              </div>

              {/* Education */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8066] print:text-blue-800">
                  Education
                </h2>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-white/[0.08] bg-[#16111F]/85 p-3.5 print:border-zinc-300 print:bg-transparent"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-[#FFF1EB] print:text-black">{edu.degree}</p>
                        {edu.cgpa ? (
                          <span className="font-mono text-xs text-[#FF8066] print:text-blue-700">
                            CGPA {edu.cgpa}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-xs text-[#DECBD9] print:text-zinc-800">{edu.specialization}</p>
                      <p className="mt-1 text-xs text-[#B2A0B8] print:text-zinc-600">
                        {edu.institution} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8066] print:text-blue-800">
                  Experience
                </h2>
                <div className="mt-2.5 space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[#FFF1EB] print:text-black">
                          {exp.role} — <span className="text-[#F4E4DF] print:text-blue-700">{exp.company}</span>
                        </p>
                        <span className="font-mono text-xs text-[#B2A0B8] print:text-zinc-600">
                          {exp.duration}
                        </span>
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#B2A0B8] print:text-zinc-800">
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8066] print:text-blue-800">
                  Key Projects
                </h2>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[#FFF1EB] print:text-black">{proj.title}</p>
                        <span className="font-mono text-[11px] text-[#B2A0B8] print:text-zinc-600">
                          {proj.techStack.join(' · ')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#B2A0B8] print:text-zinc-800">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8066] print:text-blue-800">
                  Technical Skills
                </h2>
                <div className="mt-2.5 space-y-1.5 text-xs">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-[#B2A0B8] print:text-zinc-800">
                      <span className="font-semibold text-[#FFF1EB] print:text-black">{cat.title}: </span>
                      {cat.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              {/* Certifications & Achievements */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8066] print:text-blue-800">
                  Certifications &amp; Achievements
                </h2>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 text-xs">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id} className="text-[#B2A0B8] print:text-zinc-800">
                      <span className="font-semibold text-[#FFF1EB] print:text-black">
                        {cert.title}
                      </span>{' '}
                      — {cert.issuer} ({cert.issueDate})
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-[#B2A0B8] print:text-zinc-800">
                  {ACHIEVEMENTS.map((ach) => (
                    <li key={ach}>{ach}</li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
