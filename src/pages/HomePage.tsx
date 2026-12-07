import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Users,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AnimatedCounter, RevealSection } from '../components/MotionPrimitives';
import { ApproachTimeline } from '../components/ApproachTimeline';
import { DomainIcon } from '../components/DomainIcon';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  BRANCH_STATISTICS,
  GLOBAL_STAT_DATASETS,
  GLOBAL_STATS_VERIFICATION_NOTICE,
} from '../data/statistics';
import { SERVICES } from '../data/services';
import { PROJECTS, ProjectCaseStudy } from '../data/projects';
import { HOSTED_COMPETITIONS, NATIONAL_CASE_WINS } from '../data/achievements';
import { EXECUTIVE_TEAM, EXECUTIVE_TEAM_META } from '../data/team';
import { ORIENTATION_2025, TRAINING_WORKSHOPS } from '../data/events';

export const HomePage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedGlobalSource, setSelectedGlobalSource] = useState<
    'proposal-2026' | 'annual-report-2025-26'
  >('proposal-2026');
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const activeGlobalDataset =
    GLOBAL_STAT_DATASETS.find((d) => d.id === selectedGlobalSource) ??
    GLOBAL_STAT_DATASETS[0];

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <>
      <PageMeta
        title="Official Website"
        description="180 Degrees Consulting, IIT (ISM) Dhanbad — Empowering nonprofits, social enterprises, and impact-driven organisations through strategic, research-backed consulting."
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-forest-deep bg-forest-deep text-white">
        <div className="absolute inset-0">
          <img
            src="/images/campus/heritage-building.png"
            alt="IIT (ISM) Dhanbad Heritage Building"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/90 to-forest/65" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 border border-white/20 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widestCaps text-brand-lime">
              <span>IIT (ISM) Dhanbad</span>
              <span className="h-1 w-1 rounded-full bg-brand-lime" />
              <span>Established {SITE_CONFIG.establishedYear}</span>
            </div>

            <h1 className="mt-7 font-serif text-4xl font-medium leading-[1.05] tracking-editorial text-white sm:text-6xl lg:text-[4.25rem]">
              Navigating Change.
              <br />
              <span className="italic text-brand-lime">Delivering Impact.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">
              {SITE_CONFIG.heroSupportingText}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 bg-brand px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-forest-deep transition-colors hover:bg-brand-lime focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact?intent=partner"
                className="inline-flex items-center gap-2.5 border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-brand-lime hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="h-4 w-4 text-brand-lime" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom brand rule */}
        <div className="relative border-t border-white/15 bg-forest-deep/80">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <span className="font-mono uppercase tracking-widestCaps text-brand-lime">
              {SITE_CONFIG.taglines.secondary}
            </span>
            <span>{SITE_CONFIG.taglines.purpose}</span>
          </div>
        </div>
      </section>

      {/* 2. BRANCH-LEVEL IMPACT STATISTICS (PROPOSAL FIGURES) */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 border-b border-forest/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                Chapter Scale · IIT (ISM) Dhanbad
              </div>
              <h2 className="mt-1 text-xl font-semibold text-charcoal sm:text-2xl">
                Analytical depth across engineering, sciences, and management
              </h2>
            </div>
            <span className="font-mono text-[11px] text-charcoal-subtle">
              IIT (ISM) Dhanbad Chapter · Est. 2025
            </span>
          </div>

          <div className="mt-8 grid gap-px bg-forest/15 sm:grid-cols-3">
            {BRANCH_STATISTICS.stats.map((stat) => (
              <div key={stat.id} className="bg-white p-6 sm:p-8">
                <div className="font-serif text-4xl font-medium text-forest sm:text-5xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-base font-semibold text-charcoal">
                  {stat.label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE + GLOBAL 180DC NETWORK (SEPARATE SOURCE-ATTRIBUTED STATS) */}
      <section className="border-b border-forest/15 bg-paper editorial-grid-bg">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <RevealSection className="lg:col-span-6">
              <SectionHeader
                eyebrow="01 · Who We Are"
                title="Bridging academic excellence with"
                serifEmphasis="measurable social impact"
                description={SITE_CONFIG.aboutBranchSummary}
              />

              <blockquote className="mt-8 border-l-2 border-brand bg-white p-6 shadow-sm">
                <p className="font-serif text-lg italic leading-relaxed text-charcoal sm:text-xl">
                  &ldquo;{SITE_CONFIG.missionStatement}&rdquo;
                </p>
                <footer className="mt-3 font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                  Mission — 180DC IIT (ISM) Dhanbad
                </footer>
              </blockquote>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep"
                >
                  <span>Read Our Founding Story</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-lime" />
                </Link>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 border border-forest/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-forest hover:text-forest"
                >
                  <span>Meet the Leadership</span>
                </Link>
              </div>
            </RevealSection>

            {/* Separate Global 180DC Statistics Panel */}
            <RevealSection delay={0.1} className="lg:col-span-6">
              <div className="border border-forest/20 bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-3 border-b border-forest/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                      Global 180DC Network
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-charcoal">
                      World&apos;s Largest University-Based Consultancy
                    </h3>
                  </div>
                  <img
                    src="/images/brand/180dc-globe.png"
                    alt="180DC Globe"
                    className="h-9 w-9 object-contain"
                  />
                </div>

                {/* Source Switcher: Keeps Proposal & Annual Report figures strictly separated */}
                <div className="mt-5">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-widestCaps text-charcoal-subtle">
                    Select Source Document (Kept Separate for Accuracy)
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {GLOBAL_STAT_DATASETS.map((ds) => {
                      const active = ds.id === selectedGlobalSource;
                      return (
                        <button
                          key={ds.id}
                          type="button"
                          onClick={() => setSelectedGlobalSource(ds.id)}
                          className={`border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                            active
                              ? 'border-forest bg-forest text-white'
                              : 'border-forest/20 bg-paper text-charcoal hover:border-forest'
                          }`}
                        >
                          <div>{ds.sourceLabel}</div>
                          <div
                            className={`mt-0.5 font-normal ${
                              active ? 'text-white/75' : 'text-charcoal-subtle'
                            }`}
                          >
                            {ds.documentReference}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {activeGlobalDataset.stats.map((item) => (
                    <div
                      key={item.id}
                      className="border border-forest/10 bg-paper p-4"
                    >
                      <div className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                        <AnimatedCounter
                          target={item.value}
                          suffix={item.suffix}
                        />
                      </div>
                      <div className="mt-1 text-xs font-semibold text-charcoal">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 overflow-hidden border border-forest/10 bg-charcoal">
                  <img
                    src="/images/brand/global-map.png"
                    alt="180 Degrees Consulting global branch presence map"
                    loading="lazy"
                    className="h-40 w-full object-cover object-center opacity-90"
                  />
                </div>

                <div className="mt-4 flex items-start gap-2.5 border border-forest/15 bg-brand-tint/60 p-3.5 text-xs leading-relaxed text-charcoal-muted">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span>{GLOBAL_STATS_VERIFICATION_NOTICE}</span>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO — INTERACTIVE PRACTICE PREVIEW */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="02 · What We Do"
              title="Six specialised"
              serifEmphasis="consulting practices"
              description="Tailored solutions spanning focused 2–4 week Insight Sprints to full-cycle strategic transformation partnerships."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 border border-forest/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <span>All Services &amp; Engagement Models</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid border border-forest/15 lg:grid-cols-12">
            {/* Practice List */}
            <div className="divide-y divide-forest/10 border-b border-forest/15 lg:col-span-5 lg:border-b-0 lg:border-r">
              {SERVICES.map((service, idx) => {
                const active = idx === activeServiceIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`flex w-full items-center justify-between px-5 py-4 text-left transition-colors ${
                      active
                        ? 'bg-forest text-white'
                        : 'bg-white text-charcoal hover:bg-paper'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs ${
                          active ? 'text-brand-lime' : 'text-forest'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="text-sm font-semibold sm:text-base">
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        active ? 'translate-x-0.5 text-brand-lime' : 'text-charcoal-subtle'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Practice Detail */}
            <div className="flex flex-col justify-between bg-paper p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-forest/20 bg-white text-forest">
                    <DomainIcon name={SERVICES[activeServiceIdx].iconName} />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                    Practice {SERVICES[activeServiceIdx].number}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-medium text-charcoal">
                  {SERVICES[activeServiceIdx].title}
                </h3>
                <p className="mt-2 font-serif text-lg italic text-forest">
                  {SERVICES[activeServiceIdx].shortTagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  {SERVICES[activeServiceIdx].description}
                </p>

                <div className="mt-6">
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-charcoal-subtle">
                    Core Capabilities
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {SERVICES[activeServiceIdx].capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-2 border border-forest/10 bg-white px-3.5 py-2.5 text-sm text-charcoal"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-forest/15 pt-5">
                <p className="text-xs text-charcoal-muted">
                  {SERVICES[activeServiceIdx].outcomeFocus}
                </p>
                <Link
                  to="/industries"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
                >
                  <span>Explore 8 Sector Domains</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR CONSULTING APPROACH */}
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="03 · Our Consulting Approach"
              title="Five-stage"
              serifEmphasis="methodology"
              description="Developed in alignment with 180DC's globally standardised approach—iterative, client-collaborative, and outcome-focused."
            />
            <Link
              to="/approach"
              className="inline-flex shrink-0 items-center gap-2 border border-forest/25 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <span>Full Methodology View</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10">
            <ApproachTimeline compact />
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="04 · Featured Projects"
              title="Verified client"
              serifEmphasis="case studies"
              description="From European PropTech market expansion to national NGO programme evaluations and Bangalore marketplace launches."
            />
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="h-3.5 w-3.5 text-brand-lime" />
            </Link>
          </div>

          {/* Two Editorial Feature Case Studies */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <RevealSection
                key={project.id}
                className="group flex flex-col border border-forest/15 bg-paper transition-colors hover:border-forest/40"
              >
                <div className="relative h-60 overflow-hidden border-b border-forest/15 bg-forest">
                  {project.heroImage && (
                    <img
                      src={project.heroImage}
                      alt={project.client}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/35 to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-3 bg-white/95 px-3 py-2">
                    <img
                      src={project.logoImage}
                      alt={`${project.client} logo`}
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="font-mono text-[11px] uppercase tracking-widestCaps text-brand-lime">
                      Case {project.number} · {project.duration}
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-medium sm:text-3xl">
                      {project.client}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-sm font-semibold text-forest">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                      {project.overview}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2 border-y border-forest/10 py-4">
                      {project.metrics.slice(0, 3).map((m) => (
                        <div key={m.label}>
                          <div className="font-serif text-xl font-medium text-forest">
                            {m.value}
                          </div>
                          <div className="text-[11px] leading-snug text-charcoal-subtle">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-charcoal-subtle">
                      {project.sector}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          {/* Secondary Projects Strip (iDC & BuzzHive) */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between border border-forest/15 bg-white p-6 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-forest/15 bg-paper p-2">
                    <img
                      src={project.logoImage}
                      alt={`${project.client} logo`}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widestCaps text-forest">
                      Project {project.number} · {project.sector}
                    </div>
                    <h4 className="mt-0.5 text-base font-semibold text-charcoal">
                      {project.client}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="mt-4 inline-flex shrink-0 items-center gap-1.5 border border-forest/20 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-forest transition-colors hover:bg-forest hover:text-white sm:mt-0"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR ACHIEVEMENTS */}
      <section className="border-b border-forest-deep bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              dark
              eyebrow="05 · Our Achievements"
              title="National podiums &"
              serifEmphasis="flagship competitions"
              description="In Season 1 alone, 180DC IIT (ISM) Dhanbad hosted 4,400+ combined participants across Nexus '25 & Consultrix 2025 and reached national podiums at BITS Pilani and SRCC."
            />
            <Link
              to="/achievements"
              className="inline-flex shrink-0 items-center gap-2 border border-white/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-brand-lime hover:bg-white/10"
            >
              <span>View Achievements Timeline</span>
              <ArrowRight className="h-3.5 w-3.5 text-brand-lime" />
            </Link>
          </div>

          {/* Hosted Competitions Highlight */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {HOSTED_COMPETITIONS.map((comp) => (
              <div
                key={comp.id}
                className="border border-white/15 bg-forest-deep/60 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
                    Hosted Flagship · {comp.year}
                  </span>
                  <Award className="h-4 w-4 text-brand-lime" />
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium text-white">
                  {comp.title}
                </h3>
                <p className="mt-1 text-sm text-white/75">{comp.subtitle}</p>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/15 pt-4">
                  {comp.stats.map((s) => (
                    <div key={s.label}>
                      <div className="font-serif text-2xl text-brand-lime">
                        {s.value}
                      </div>
                      <div className="text-[11px] text-white/70">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* National Case Wins Grid */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NATIONAL_CASE_WINS.map((win) => (
              <div
                key={win.id}
                className="flex flex-col justify-between border border-white/15 bg-white/5 p-5 transition-colors hover:border-brand-lime/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-brand/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widestCaps text-brand-lime">
                      {win.result}
                    </span>
                    <span className="font-mono text-[11px] text-white/60">
                      {win.institution}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-white">
                    {win.competition}
                  </h4>
                  <p className="mt-1 text-xs text-brand-lime/90">
                    {win.caseFocus}
                  </p>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-white/75">
                    {win.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR TEAM & RECENT ACTIVITIES */}
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Team Highlight */}
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="06 · Our Team"
                title="Season 2"
                serifEmphasis="Executive Leadership"
                description={EXECUTIVE_TEAM_META.intro}
              />

              <div className="mt-8 overflow-hidden border border-forest/15 bg-white">
                <img
                  src={EXECUTIVE_TEAM_META.groupPhoto}
                  alt="180DC IIT (ISM) Dhanbad Executive Team"
                  loading="lazy"
                  className="h-64 w-full object-cover object-[center_20%] sm:h-80"
                />
                <div className="grid grid-cols-2 gap-3 border-t border-forest/15 p-5 sm:grid-cols-4">
                  {EXECUTIVE_TEAM.map((member) => (
                    <div key={member.id}>
                      <div className="text-sm font-semibold text-charcoal">
                        {member.name}
                      </div>
                      <div className="text-[11px] text-charcoal-muted">
                        {member.position}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-deep"
                >
                  <Users className="h-3.5 w-3.5 text-brand-lime" />
                  <span>Full Team &amp; Founding Cohort</span>
                </Link>
                <Link
                  to="/mentors"
                  className="inline-flex items-center gap-2 border border-forest/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-forest hover:text-forest"
                >
                  <span>Meet Our Mentors</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Recent Activities Highlight */}
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="07 · Recent Activities"
                title="Training &"
                serifEmphasis="campus learning"
              />

              <div className="mt-8 space-y-4">
                <div className="border border-forest/15 bg-white p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    <Calendar className="h-3.5 w-3.5 text-brand" />
                    <span>Inaugural Launch</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-charcoal">
                    {ORIENTATION_2025.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                    {ORIENTATION_2025.description}
                  </p>
                </div>

                <div className="border border-forest/15 bg-white p-5">
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    Consultant Training Workshops
                  </div>
                  <ul className="mt-3 divide-y divide-forest/10">
                    {TRAINING_WORKSHOPS.map((w) => (
                      <li key={w.id} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="text-sm font-semibold text-charcoal">
                          {w.title}
                        </div>
                        <div className="text-xs text-charcoal-muted">
                          {w.speakers
                            .map((s) => `${s.name} (${s.role})`)
                            .join(' · ')}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/events"
                    className="inline-flex items-center gap-2 border border-forest/25 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-forest hover:text-white"
                  >
                    <span>Events &amp; Workshops</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-2 border border-forest/25 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-forest hover:text-forest"
                  >
                    <span>Photo Gallery</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. BECOME A PARTNER & JOIN OUR TEAM */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Become a Partner */}
            <div className="flex flex-col justify-between border border-forest bg-forest p-8 text-white sm:p-10">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
                  <Briefcase className="h-4 w-4" />
                  <span>08 · Become a Partner</span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-medium">
                  Collaborate with 180DC IIT (ISM) Dhanbad
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  Whether you are a nonprofit, social enterprise, startup, or growth-stage institution, our dedicated 3–6 consultant teams deliver research-backed strategy across Insight Sprints, Strategy Engagements, and Transformation Partnerships.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/contact?intent=partner"
                  className="inline-flex items-center gap-2 bg-brand px-5 py-3 text-xs font-semibold uppercase tracking-wider text-forest-deep transition-colors hover:bg-brand-lime"
                >
                  <span>Partner With Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Join Our Team */}
            <div className="flex flex-col justify-between border border-forest/20 bg-paper p-8 sm:p-10">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                  <Users className="h-4 w-4 text-brand" />
                  <span>09 · Join Our Team</span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-medium text-charcoal">
                  {SITE_CONFIG.taglines.recruitmentHeadline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  Build structured problem-solving, client communication, and strategic leadership skills by working on real-world consulting engagements alongside global 180DC mentors.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/recruitment"
                  className="inline-flex items-center gap-2 border border-forest bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-forest transition-colors hover:bg-forest hover:text-white"
                >
                  <span>Explore Recruitment</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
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
