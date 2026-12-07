import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { PROJECTS, ProjectCaseStudy } from '../data/projects';

export const ProjectsPage: React.FC = () => {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  return (
    <>
      <PageMeta
        title="Our Projects"
        description="Explore verified consulting engagements delivered by 180DC IIT (ISM) Dhanbad, including Space Era Germany, CRY: Child Rights and You, iDC, and BuzzHive."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Client Case-Study Portfolio
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Research-driven engagements across{' '}
              <span className="italic text-brand-lime">Europe &amp; India.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Selected consulting engagements spanning European PropTech market expansion, national NGO impact evaluation, and high-growth digital outreach.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={project.id}
                className="overflow-hidden border border-forest/20 bg-white"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Visual / Brand Column */}
                  <div
                    className={`relative flex flex-col justify-between border-b border-forest/15 bg-forest text-white lg:col-span-5 lg:border-b-0 ${
                      isEven ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                    }`}
                  >
                    {project.heroImage ? (
                      <>
                        <div className="relative h-64 w-full overflow-hidden lg:h-full lg:min-h-[380px]">
                          <img
                            src={project.heroImage}
                            alt={project.client}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/20" />
                          <div className="absolute left-6 top-6 bg-white/95 p-2.5">
                            <img
                              src={project.logoImage}
                              alt={`${project.client} logo`}
                              className="h-9 w-auto object-contain"
                            />
                          </div>
                          <div className="absolute bottom-6 left-6 right-6">
                            <div className="font-mono text-[11px] uppercase tracking-widestCaps text-brand-lime">
                              Project {project.number} · {project.duration}
                            </div>
                            <h2 className="mt-1 font-serif text-3xl font-medium">
                              {project.client}
                            </h2>
                            <p className="mt-1 text-sm text-white/80">
                              {project.sector}
                            </p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full min-h-[280px] flex-col justify-between p-8">
                        <div>
                          <div className="inline-block bg-white p-3">
                            <img
                              src={project.logoImage}
                              alt={`${project.client} logo`}
                              className="h-10 w-auto object-contain"
                            />
                          </div>
                        </div>
                        <div className="mt-8">
                          <div className="font-mono text-[11px] uppercase tracking-widestCaps text-brand-lime">
                            Project {project.number} · {project.duration}
                          </div>
                          <h2 className="mt-1.5 font-serif text-3xl font-medium">
                            {project.client}
                          </h2>
                          <p className="mt-1.5 text-sm text-white/80">
                            {project.sector}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Editorial Case Content Column */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest/10 pb-4">
                        <span className="font-serif text-xl italic text-forest">
                          {project.subtitle}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal-subtle">
                          <Clock className="h-3.5 w-3.5 text-forest" />
                          {project.duration}
                        </span>
                      </div>

                      {/* Quantitative Metrics */}
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="border border-forest/10 bg-paper p-3.5"
                          >
                            <div className="font-serif text-2xl font-medium text-forest">
                              {metric.value}
                            </div>
                            <div className="mt-0.5 text-[11px] leading-snug text-charcoal-muted">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-widestCaps text-forest">
                            Context &amp; Overview
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                            {project.overview}
                          </p>
                        </div>
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-widestCaps text-forest">
                            Business Challenge
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                            {project.challenge}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-forest/10 pt-5">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                          <CheckCircle2 className="h-3.5 w-3.5 text-brand" />
                          <span>Key Work Delivered</span>
                        </div>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {project.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-charcoal"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-forest/15 pt-5">
                      <span className="font-mono text-[11px] text-charcoal-subtle">
                        {project.sector}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep"
                      >
                        <Layers className="h-3.5 w-3.5 text-brand-lime" />
                        <span>Open Full Case Brief</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* CTA Banner */}
          <div className="border border-forest bg-forest p-8 text-white sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <SectionHeader
                dark
                eyebrow="Work With Us"
                title="Have a strategic challenge for our next cohort?"
                description="Scope an Insight Sprint, Strategy Engagement, or Transformation Partnership with our Business Development team."
              />
              <Link
                to="/contact?intent=partner"
                className="inline-flex shrink-0 items-center gap-2 bg-brand px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-forest-deep hover:bg-brand-lime"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};
