import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, Layers, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectCaseStudy } from '../data/projects';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-forest/20 bg-paper shadow-2xl"
          >
            {/* Header Band */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/15 bg-white px-6 py-4 sm:px-8">
              <div className="flex items-center gap-4">
                <img
                  src={project.logoImage}
                  alt={`${project.client} logo`}
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    Project {project.number} · {project.sector}
                  </div>
                  <h3
                    id="case-study-title"
                    className="text-lg font-semibold text-charcoal sm:text-xl"
                  >
                    {project.client}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="border border-forest/20 p-2 text-charcoal transition-colors hover:bg-forest hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero Image if present */}
            {project.heroImage && (
              <div className="relative h-56 w-full overflow-hidden border-b border-forest/15 bg-forest sm:h-64">
                <img
                  src={project.heroImage}
                  alt={project.client}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white sm:left-8">
                  <p className="font-serif text-2xl italic sm:text-3xl">
                    {project.subtitle}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-8 p-6 sm:p-8">
              {!project.heroImage && (
                <div>
                  <p className="font-serif text-2xl italic text-forest sm:text-3xl">
                    {project.subtitle}
                  </p>
                </div>
              )}

              {/* Quantitative Metrics Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-forest/15 bg-white p-4"
                  >
                    <div className="font-serif text-2xl font-medium text-forest">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs leading-snug text-charcoal-muted">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="border border-forest/15 bg-white p-6">
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    Client Overview
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {project.overview}
                  </p>
                </div>

                <div className="border border-forest/15 bg-white p-6">
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    Strategic Challenge
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {project.challenge}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                    <Layers className="h-4 w-4 text-brand" />
                    <span>Research &amp; Methodology</span>
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {project.methodology.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                    <Check className="h-4 w-4 text-brand" />
                    <span>Key Deliverables</span>
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="border-l-2 border-brand/60 bg-white px-3.5 py-2.5 text-sm text-charcoal"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {project.useCases && project.useCases.length > 0 && (
                <div className="border border-forest/15 bg-brand-tint/50 p-5">
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    Mapped Application Domains
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.useCases.map((uc) => (
                      <span
                        key={uc}
                        className="border border-forest/15 bg-white px-3 py-1.5 text-xs font-medium text-charcoal"
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-4 border-t border-forest/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4 text-xs text-charcoal-subtle">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-forest" />
                    {project.duration}
                  </span>
                  <span>{project.sector}</span>
                </div>
                <Link
                  to="/contact?intent=partner"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep"
                >
                  <span>Discuss a Similar Engagement</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-brand-lime" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
