import React, { useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { RevealSection } from '../components/MotionPrimitives';
import { HOSTED_COMPETITIONS, NATIONAL_CASE_WINS } from '../data/achievements';

export const AchievementsPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Podium' | 'Finalist'>('All');

  const filteredWins =
    filter === 'All'
      ? NATIONAL_CASE_WINS
      : NATIONAL_CASE_WINS.filter((w) => w.category === filter);

  return (
    <>
      <PageMeta
        title="Achievements & Competitions"
        description="Season 1 milestones of 180DC IIT (ISM) Dhanbad: Nexus '25 (2,600+ participants), Consultrix 2025 (1,800+ registrations), and national podiums at SRCC, BITS Pilani, IIT Kharagpur, IIT BHU, and IIT Kanpur."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Season 1 · 2025–2026 Track Record
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Competitions hosted &amp;{' '}
              <span className="italic text-brand-lime">
                national podium triumphs.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Hosting 4,400+ combined participants across flagship competitions while representing IIT (ISM) Dhanbad on national case podiums.
            </p>
          </div>
        </div>
      </section>

      {/* Hosted Flagship Competitions */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="01 · Flagship Events Hosted"
            title="Building a nationwide"
            serifEmphasis="case culture"
            description="In our founding year, 180DC IIT (ISM) Dhanbad executed two pan-India case competitions attracting over 4,400 combined registrations."
          />

          <div className="mt-12 space-y-12">
            {HOSTED_COMPETITIONS.map((comp) => (
              <div
                key={comp.id}
                className="border border-forest/20 bg-paper p-6 sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                      <Trophy className="h-4 w-4 text-brand" />
                      <span>Hosted Competition · {comp.year}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
                      {comp.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-forest">
                      {comp.subtitle}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3 border-y border-forest/15 py-4">
                      {comp.stats.map((s) => (
                        <div key={s.label}>
                          <div className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                            {s.value}
                          </div>
                          <div className="text-xs text-charcoal-muted">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 space-y-4">
                      {comp.highlights.map((h) => (
                        <div
                          key={h.title}
                          className="border-l-2 border-brand bg-white p-4"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-widestCaps text-forest">
                            {h.label}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-charcoal">
                            {h.title}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                            {h.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 lg:col-span-6">
                    {comp.images.map((img, i) => (
                      <div
                        key={img}
                        className="overflow-hidden border border-forest/15 bg-white"
                      >
                        <img
                          src={img}
                          alt={`${comp.title} highlight ${i + 1}`}
                          loading="lazy"
                          className={`w-full object-cover ${
                            i === 0 ? 'h-60 sm:h-64' : 'h-44 sm:h-48'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* National Case Competition Timeline */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="02 · National Case Competition Timeline"
              title="Our consultants on the"
              serifEmphasis="national stage"
              description="Season 1 (2025–2026) finalist and podium recognitions across IITs, BITS Pilani, and SRCC."
            />

            <div className="inline-flex border border-forest/20 bg-white p-1">
              {(['All', 'Podium', 'Finalist'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    filter === tab
                      ? 'bg-forest text-white'
                      : 'text-charcoal hover:text-forest'
                  }`}
                >
                  {tab === 'All' ? 'All (6)' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-12 border-l-2 border-forest/25 pl-6 sm:pl-10">
            <div className="space-y-8">
              {filteredWins.map((win) => (
                <RevealSection
                  key={win.id}
                  className="relative border border-forest/15 bg-white"
                >
                  {/* Timeline node */}
                  <span
                    className={`absolute -left-[33px] top-8 h-3.5 w-3.5 rounded-full border-2 border-paper sm:-left-[49px] ${
                      win.category === 'Podium' ? 'bg-brand' : 'bg-forest'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="grid lg:grid-cols-12">
                    <div className="overflow-hidden border-b border-forest/15 bg-paper lg:col-span-4 lg:border-b-0 lg:border-r">
                      <img
                        src={win.image}
                        alt={`${win.competition} — ${win.institution}`}
                        loading="lazy"
                        className="h-56 w-full object-cover lg:h-full"
                      />
                    </div>

                    <div className="p-6 sm:p-8 lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widestCaps ${
                            win.category === 'Podium'
                              ? 'bg-forest text-brand-lime'
                              : 'bg-brand-tint text-forest'
                          }`}
                        >
                          <Award className="h-3.5 w-3.5" />
                          {win.result}
                        </span>
                        <span className="font-mono text-xs text-charcoal-subtle">
                          {win.year} · {win.institution}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                        {win.competition}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-forest">
                        {win.caseFocus}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                        {win.summary}
                      </p>

                      <div className="mt-5 grid gap-2 border-t border-forest/10 pt-4 sm:grid-cols-3">
                        {win.keyHighlights.map((hl) => (
                          <div
                            key={hl}
                            className="border-l-2 border-brand/60 bg-paper px-3 py-2 text-xs text-charcoal"
                          >
                            {hl}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
