import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import {
  EXECUTIVE_TEAM,
  EXECUTIVE_TEAM_META,
  ExecutiveMember,
  FOUNDING_TEAM,
  PASSING_BATCH_REFLECTIONS,
} from '../data/team';

type DepartmentFilter = 'All' | ExecutiveMember['department'];

const DEPARTMENTS: DepartmentFilter[] = [
  'All',
  'Leadership',
  'Business Development',
  'Consulting',
  'Marketing',
  'Finance & Legal',
];

export const TeamPage: React.FC = () => {
  const [department, setDepartment] = useState<DepartmentFilter>('All');

  const filteredExecutive =
    department === 'All'
      ? EXECUTIVE_TEAM
      : EXECUTIVE_TEAM.filter((m) => m.department === department);

  return (
    <>
      <PageMeta
        title="Our Team"
        description="Meet the Current Executive Board of 180DC IIT (ISM) Dhanbad alongside our historical Season 1 Founding Team and Passing Batch leaders."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Leadership &amp; Chapter Lineage
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Current Executive Board &amp;{' '}
              <span className="italic text-brand-lime">Founding Cohort.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              {EXECUTIVE_TEAM_META.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Current Executive Board */}
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Group Portrait Banner */}
          <div className="mb-12 overflow-hidden border border-forest/20 bg-white">
            <img
              src={EXECUTIVE_TEAM_META.groupPhoto}
              alt="180 Degrees Consulting IIT (ISM) Dhanbad Executive Team"
              className="h-64 w-full object-cover object-[center_20%] sm:h-[420px]"
            />
            <div className="flex flex-col gap-2 border-t border-forest/15 bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                {EXECUTIVE_TEAM_META.cohortLabel}
              </span>
              <span className="text-xs text-charcoal-subtle">
                IIT (ISM) Dhanbad Chapter
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="01 · Executive Board"
              title="Current Executive"
              serifEmphasis="Team"
              description="Filter leadership by functional portfolio. Only verified contact details and LinkedIn URLs from official chapter documents are displayed."
            />

            <div className="flex flex-wrap gap-1.5 border border-forest/20 bg-white p-1">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                    department === dept
                      ? 'bg-forest text-white'
                      : 'text-charcoal hover:text-forest'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredExecutive.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between border border-forest/15 bg-white p-6 text-center transition-colors hover:border-forest/40"
              >
                <div>
                  <div className="mx-auto h-32 w-32 overflow-hidden rounded-full border-2 border-forest/20 bg-paper">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  </div>
                  <div className="mt-4 font-mono text-[10px] uppercase tracking-widestCaps text-forest">
                    {member.department}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-charcoal">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-charcoal-muted">
                    {member.position}
                  </p>
                </div>

                {(member.email || member.linkedinUrl) && (
                  <div className="mt-5 flex items-center justify-center gap-3 border-t border-forest/10 pt-4">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        title={member.email}
                        className="inline-flex items-center gap-1 border border-forest/20 px-2.5 py-1.5 text-xs font-medium text-forest transition-colors hover:bg-forest hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Email</span>
                      </a>
                    )}
                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 border border-forest/20 px-2.5 py-1.5 text-xs font-medium text-forest transition-colors hover:bg-forest hover:text-white"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Section: Founding Team & Season 1 Passing Batch */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="02 · Historical Archive · Season 1 (2025–2026)"
            title="Founding Team &"
            serifEmphasis="Season 1 Leadership"
            description="Honouring the six founding members who brought 180 Degrees Consulting to IIT (ISM) Dhanbad and the departing Season 1 executive members."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FOUNDING_TEAM.map((founder) => (
              <div
                key={founder.id}
                className="flex items-center gap-4 border border-forest/15 bg-paper p-5"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-forest/20 bg-white">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    loading="lazy"
                    className="h-full w-full scale-[1.06] object-cover"
                  />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widestCaps text-forest">
                    Founding Cohort
                  </div>
                  <h3 className="mt-0.5 text-base font-semibold text-charcoal">
                    {founder.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-charcoal-muted">
                    {founder.season1Role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Season 1 Executive Batch Members */}
          <div className="mt-12 border-t border-forest/15 pt-10">
            <h3 className="font-serif text-2xl font-medium text-charcoal">
              Season 1 Passing Executive Reflections
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {PASSING_BATCH_REFLECTIONS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 border border-forest/15 bg-paper p-5"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-forest/20 bg-white">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-charcoal">
                      {item.name}
                    </div>
                    <div className="text-xs font-medium text-forest">
                      {item.role}
                    </div>
                    <p className="mt-2 font-serif text-sm italic text-charcoal-muted">
                      &ldquo;{item.farewellMessage}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-forest/15 bg-paper p-6">
            <div>
              <h3 className="text-lg font-semibold text-charcoal">
                Looking for our industry advisors and 180DC Global mentors?
              </h3>
              <p className="text-sm text-charcoal-muted">
                Meet consultants from BCG, Bain &amp; Co., Accenture S&amp;C, Meesho, and 180DC APAC guiding our chapter.
              </p>
            </div>
            <Link
              to="/mentors"
              className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-deep"
            >
              <span>View Our Mentors</span>
              <ArrowRight className="h-3.5 w-3.5 text-brand-lime" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
