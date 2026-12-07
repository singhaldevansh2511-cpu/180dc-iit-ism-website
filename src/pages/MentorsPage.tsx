import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { MENTORS } from '../data/team';

export const MentorsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Our Mentors"
        description="Meet the industry mentors and 180DC APAC leadership guiding 180 Degrees Consulting IIT (ISM) Dhanbad, including consultants from BCG, Bain & Co., Accenture S&C, and Meesho."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Advisory &amp; Mentorship Network
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Guided by global{' '}
              <span className="italic text-brand-lime">
                consulting practitioners.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Our consultants benefit from structured mentorship via the 180DC APAC operations team, alumni founders, and senior practitioners at leading strategy and technology firms.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="Advisory & Mentorship Roster"
            title="Our Mentors"
            description="180DC APAC leadership, alumni founders, and senior practitioners advising our consultants across client engagements."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MENTORS.map((mentor) => (
              <div
                key={mentor.id}
                className="flex flex-col justify-between border border-forest/15 bg-white p-7 text-center transition-colors hover:border-forest/40"
              >
                <div>
                  <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border-2 border-brand/60 bg-paper">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="mt-5 font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    {mentor.organisation}
                  </div>
                  <h2 className="mt-1.5 font-serif text-2xl font-medium text-charcoal">
                    {mentor.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-forest">
                    {mentor.designation}
                  </p>
                </div>

                {mentor.relationshipNote && (
                  <div className="mt-5 border-t border-forest/10 pt-4 text-xs text-charcoal-muted">
                    {mentor.relationshipNote}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-forest/15 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <h3 className="text-base font-semibold text-charcoal">
                  Practitioner-led training workshops
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Several of our mentors also lead live consulting framework workshops for IIT (ISM) Dhanbad students.
                </p>
              </div>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-deep"
            >
              <span>View Training Workshops</span>
              <ArrowRight className="h-3.5 w-3.5 text-brand-lime" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
