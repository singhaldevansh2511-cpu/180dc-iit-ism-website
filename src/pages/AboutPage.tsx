import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, GraduationCap, ShieldCheck } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { RevealSection } from '../components/MotionPrimitives';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  FOUNDING_STORY,
  FOUNDING_TEAM,
  PASSING_BATCH_REFLECTIONS,
} from '../data/team';

export const AboutPage: React.FC = () => {
  const [activeMilestone, setActiveMilestone] = useState(0);

  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about 180 Degrees Consulting worldwide, the IIT (ISM) Dhanbad chapter established in 2025, our mission, and our six founding members."
      />

      {/* Editorial Page Hero */}
      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
                About Us · Global &amp; Chapter Identity
              </div>
              <h1 className="mt-3 font-serif text-4xl font-medium leading-tight sm:text-5xl">
                Creating sustainable social impact through{' '}
                <span className="italic text-brand-lime">
                  strategic consulting.
                </span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
                {SITE_CONFIG.aboutGlobalSummary}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/20 bg-forest-deep p-2">
                <img
                  src="/images/campus/heritage-wide.png"
                  alt="IIT (ISM) Dhanbad Heritage Building"
                  className="h-56 w-full object-cover sm:h-64"
                />
                <div className="px-3 py-2.5 font-mono text-[11px] text-white/70">
                  IIT (ISM) Dhanbad Heritage Campus · Est. 1926 (100 Years of Excellence)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Global 180DC & About IIT (ISM) Dhanbad */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-2">
            <RevealSection className="border border-forest/15 bg-paper p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <Globe2 className="h-5 w-5 text-forest" />
                <span className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                  180 Degrees Consulting Global
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium text-charcoal">
                World&apos;s largest university-based consultancy
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                180 Degrees Consulting empowers organisations through strategic consulting committed to creating sustainable social impact. Its approach is driven by professionalism, innovation, collaboration, and research-backed problem solving to deliver meaningful and lasting value.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-forest/10 pt-5 text-xs font-medium text-charcoal">
                <div className="border border-forest/10 bg-white px-3 py-2.5">
                  Professionalism &amp; Global Standards
                </div>
                <div className="border border-forest/10 bg-white px-3 py-2.5">
                  Innovation &amp; Collaboration
                </div>
                <div className="border border-forest/10 bg-white px-3 py-2.5">
                  Research-Backed Problem Solving
                </div>
                <div className="border border-forest/10 bg-white px-3 py-2.5">
                  Sustainable Social Impact
                </div>
              </div>
            </RevealSection>

            <RevealSection delay={0.08} className="border border-forest/15 bg-paper p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-forest" />
                <span className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                  IIT (ISM) Dhanbad Chapter · Est. 2025
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium text-charcoal">
                Analytical rigour meets purpose-driven leadership
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                180DC IIT (ISM) Dhanbad is a student-led consultancy organisation established in 2025. It bridges the gap between academic excellence and professional social impact—leveraging the technical and analytical strengths of IIT (ISM) across 21 disciplines to address complex organisational challenges.
              </p>
              <div className="mt-5 flex items-start gap-3 border border-forest/15 bg-white p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <p className="text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                  All consultants receive training aligned with 180 Degrees Consulting&apos;s global standards, ensuring reliable, high-quality delivery on every project.
                </p>
              </div>
            </RevealSection>
          </div>

          {/* Mission Callout */}
          <div className="mt-10 border-l-4 border-brand bg-forest p-8 text-white sm:p-10">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Chapter Mission
            </div>
            <blockquote className="mt-3 font-serif text-2xl italic leading-relaxed sm:text-3xl">
              &ldquo;{SITE_CONFIG.missionStatement}&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Founding Story Interactive Timeline */}
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="Founding Story · Season 1"
            title={FOUNDING_STORY.headline}
            description={FOUNDING_STORY.narrative}
          />

          {/* Interactive Timeline */}
          <div className="mt-10 border border-forest/15 bg-white">
            <div className="grid divide-y divide-forest/10 border-b border-forest/15 md:grid-cols-4 md:divide-x md:divide-y-0">
              {FOUNDING_STORY.milestones.map((m, idx) => {
                const active = idx === activeMilestone;
                return (
                  <button
                    key={m.step}
                    type="button"
                    onClick={() => setActiveMilestone(idx)}
                    className={`p-5 text-left transition-colors ${
                      active
                        ? 'bg-forest text-white'
                        : 'bg-white text-charcoal hover:bg-paper'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs ${
                        active ? 'text-brand-lime' : 'text-forest'
                      }`}
                    >
                      Milestone {m.step}
                    </div>
                    <div className="mt-1.5 text-sm font-semibold">
                      {m.label}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                  Milestone {FOUNDING_STORY.milestones[activeMilestone].step}
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                  {FOUNDING_STORY.milestones[activeMilestone].label}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  {FOUNDING_STORY.milestones[activeMilestone].text}
                </p>
              </div>
              <div className="overflow-hidden border border-forest/15 lg:col-span-5">
                <img
                  src="/images/gallery/founding-glt-interview.png"
                  alt="Founding team GLT charter milestone call"
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Six Founding Members */}
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between border-b border-forest/15 pb-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                  Established 2025 · Founding Cohort
                </div>
                <h3 className="mt-1 text-2xl font-semibold text-charcoal">
                  The Six Founding Members
                </h3>
              </div>
              <Link
                to="/team"
                className="hidden items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:underline sm:inline-flex"
              >
                <span>View Full Team Directory</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FOUNDING_TEAM.map((founder) => (
                <div
                  key={founder.id}
                  className="flex items-center gap-4 border border-forest/15 bg-white p-5"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-forest/20 bg-paper">
                    <img
                      src={founder.image}
                      alt={founder.name}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-charcoal">
                      {founder.name}
                    </h4>
                    <p className="mt-1 text-xs text-forest">
                      {founder.season1Role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Passing Batch Reflections */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="Messages from Our Passing Batch"
            title="Reflections from"
            serifEmphasis="Season 1 leadership"
            description="Reflections from the Season 1 executive leaders who built 180DC IIT (ISM) Dhanbad from the ground up and passed the torch to Season 2."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PASSING_BATCH_REFLECTIONS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-forest/15 bg-paper p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-4 border-b border-forest/10 pb-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-forest/20 bg-white">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full scale-[1.06] object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal">
                        {item.name}
                      </h3>
                      <p className="text-xs font-medium text-forest">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                    {item.transformationAnswer}
                  </p>
                  <p className="mt-3 border-l-2 border-brand pl-3.5 font-serif text-base italic text-charcoal">
                    &ldquo;{item.farewellMessage}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-forest/10 pt-3 font-mono text-[11px] text-forest">
                  180DC Journey in 3 Words: {item.threeWords}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
