import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function CertificatePreviewFrame({ cert }: { cert: CertificationItem }) {
  const [imgError, setImgError] = useState(false);

  if (cert.previewImage && !imgError) {
    return (
      <img
        src={cert.previewImage}
        alt={`${cert.title} certificate`}
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#FFF1EB]">
      <object
        data={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
        type="application/pdf"
        aria-label={`${cert.title} PDF preview`}
        className="pointer-events-none h-full w-full"
      >
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#16111F] p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF8066]/30 bg-[#FF8066]/10 text-[#FF8066]">
            <FileCheck2 className="h-6 w-6" />
          </div>
          <p className="mt-3 font-display text-sm font-semibold text-[#FFF1EB]">{cert.title}</p>
          <p className="mt-1 font-mono text-[11px] text-[#B2A0B8]">
            Click to view PDF certificate
          </p>
        </div>
      </object>
    </div>
  );
}

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedCert = selectedIndex !== null ? CERTIFICATIONS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % CERTIFICATIONS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length,
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % CERTIFICATIONS.length));
  };

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="CREDENTIALS"
          title="CERTIFICATIONS & ACHIEVEMENTS"
          subtitle="Verified cloud, automation, full-stack, data engineering, and algorithmic credentials. Click any certificate to inspect it in full view."
        />

        {/* Certifications Gallery Grid — Staggered Depth Cascade */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: prefersReducedMotion ? 0 : (idx % 3) * 0.07,
              }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Clickable Preview Surface */}
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View ${cert.title} certificate`}
                className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/[0.07] bg-[#16111F] text-left cursor-pointer"
              >
                <CertificatePreviewFrame cert={cert} />

                {/* Hover View Overlay */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#100D17]/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[#FF8066]/45 bg-[#241B2D]/95 px-4 py-2 text-xs font-semibold text-[#FFF1EB] shadow-lg">
                    <Eye className="h-4 w-4 text-[#FF8066]" />
                    View Certificate
                  </span>
                </div>

                {/* Top Category & Badge Pills */}
                <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-white/[0.12] bg-[#100D17]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F4E4DF] backdrop-blur-md">
                    {cert.category}
                  </span>
                  {cert.badge ? (
                    <span className="rounded-md border border-[#C084FC]/35 bg-[#241B2D]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FF8066] backdrop-blur-md">
                      {cert.badge}
                    </span>
                  ) : null}
                </div>
              </button>

              {/* Card Details */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#FF8066]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{cert.issuer}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-[#FFF1EB]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#B2A0B8]">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-white/[0.07] pt-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#B2A0B8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 text-[#84718B]" />
                      {cert.issueDate}
                    </span>
                    {cert.expiryDate ? (
                      <span className="text-[#84718B]">Exp: {cert.expiryDate}</span>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="btn-obsidian inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#FF8066]" />
                      <span>View</span>
                    </button>

                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open original ${cert.title}`}
                      title="Open original file"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#241B2D] text-[#B2A0B8] transition-colors hover:border-[#FF8066]/45 hover:text-[#FFF1EB]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Key Achievements Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card glass-card-hover mt-8 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-[#FF8066]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#FF8066]">
                  Milestones
                </p>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#FFF1EB]">
                  Key Achievements
                </h3>
              </div>
            </div>
            <span className="rounded-lg border border-white/[0.08] bg-[#16111F]/85 px-3 py-1.5 font-mono text-[11px] text-[#B2A0B8]">
              HackerRank · CodeChef · LeetCode · AWS Academy · AlgoUniversity
            </span>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {ACHIEVEMENTS.map((achievement, idx) => (
              <li
                key={achievement}
                className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#16111F]/85 p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8066]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#84718B]">
                    Highlight 0{idx + 1}
                  </span>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#F4E4DF]">{achievement}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Interactive Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#1B1424] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#100D17] px-5 py-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF8066]">
                    {selectedCert.issuer}
                    {selectedCert.badge ? ` · ${selectedCert.badge}` : ''}
                  </p>
                  <h3
                    id="certificate-modal-title"
                    className="truncate font-display text-base font-bold text-[#FFF1EB] sm:text-lg"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-obsidian inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#FF8066]" />
                    <span className="hidden sm:inline">Open</span>
                  </a>
                  <a
                    href={selectedCert.fileUrl}
                    download
                    className="btn-platinum inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close certificate viewer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-[#241B2D] text-[#B2A0B8] hover:border-[#FF8066]/45 hover:text-[#FFF1EB] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Certificate Full View Body */}
              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#060608] p-3 sm:p-5">
                {selectedCert.fileType === 'pdf' && !selectedCert.previewImage ? (
                  <iframe
                    src={`${selectedCert.fileUrl}#toolbar=1&view=Fit`}
                    title={selectedCert.title}
                    className="h-[62vh] w-full rounded-xl border border-white/[0.08] bg-white"
                  />
                ) : (
                  <img
                    src={selectedCert.previewImage ?? selectedCert.fileUrl}
                    alt={`${selectedCert.title} full certificate`}
                    className="max-h-[62vh] w-auto max-w-full rounded-xl border border-white/[0.08] bg-white object-contain shadow-xl"
                  />
                )}

                {/* Prev / Next Navigation Buttons */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous certificate"
                  className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-[#16111F]/90 text-[#FFF1EB] backdrop-blur-md transition-colors hover:border-[#FF8066]/50 hover:text-[#FF8066] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next certificate"
                  className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-[#16111F]/90 text-[#FFF1EB] backdrop-blur-md transition-colors hover:border-[#FF8066]/50 hover:text-[#FF8066] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Footer Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#100D17] px-5 py-3.5 text-xs">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] text-[#B2A0B8]">
                  <span>Issued: {selectedCert.issueDate}</span>
                  {selectedCert.expiryDate ? (
                    <span>Expires: {selectedCert.expiryDate}</span>
                  ) : null}
                  {selectedCert.credentialId ? (
                    <span className="text-[#DECBD9]">ID: {selectedCert.credentialId}</span>
                  ) : null}
                  {selectedCert.certificationNumber ? (
                    <span className="text-[#DECBD9]">
                      No: {selectedCert.certificationNumber}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center gap-3">
                  {selectedCert.verifyUrl ? (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#FF8066] hover:underline"
                    >
                      Verify Credential <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                  <span className="font-mono text-[11px] text-[#84718B]">
                    {(selectedIndex ?? 0) + 1} / {CERTIFICATIONS.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
