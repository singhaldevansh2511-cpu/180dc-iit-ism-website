import React, { useState } from 'react';
import { BookOpen, Calendar, Layers, Users } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import {
  EXECUTIVE_TRAINING_26,
  ORIENTATION_2025,
  TRAINING_WORKSHOPS,
} from '../data/events';
import { SITE_CONFIG } from '../data/siteConfig';

export const EventsPage: React.FC = () => {
  const [activeExecModule, setActiveExecModule] = useState(0);

  return (
    <>
      <PageMeta
        title="Events & Workshops"
        description="Explore 180DC IIT (ISM) Dhanbad's Official Orientation 2025, Consultant Training Workshops with BCG, Bain, Accenture & Deloitte speakers, and Executive Training '26."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Talent &amp; Enabling Infrastructure
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Events, workshops &amp;{' '}
              <span className="italic text-brand-lime">
                executive capability building.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              From our inaugural campus orientation to industry-led consulting framework sessions and Executive Training &apos;26.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Official Orientation 2025 */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                <Calendar className="h-4 w-4 text-brand" />
                <span>01 · {ORIENTATION_2025.subtitle}</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
                {ORIENTATION_2025.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                {ORIENTATION_2025.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {ORIENTATION_2025.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-forest/20 bg-brand-tint/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-forest"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {ORIENTATION_2025.pillars.map((p) => (
                  <div
                    key={p.title}
                    className="border-t-2 border-brand bg-paper p-4"
                  >
                    <h3 className="text-sm font-semibold text-charcoal">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {ORIENTATION_2025.images.map((src, i) => (
                <div
                  key={src}
                  className="overflow-hidden border border-forest/15 bg-paper"
                >
                  <img
                    src={src}
                    alt={`Official Orientation 2025 photo ${i + 1}`}
                    loading="lazy"
                    className="h-56 w-full object-cover sm:h-64"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Consultant Training Workshops */}
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="02 · Consultant Training Workshops"
            title="Practitioner-led"
            serifEmphasis="framework mastery"
            description="Five structured sessions delivered by consultants from BCG, Bain & Co., Accenture Strategy, Vector Consulting Group, and Deloitte."
          />

          <div className="mt-12 space-y-6">
            {TRAINING_WORKSHOPS.map((workshop, idx) => (
              <div
                key={workshop.id}
                className="grid gap-6 border border-forest/15 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-4">
                    {workshop.speakers.map((speaker) => (
                      <div
                        key={speaker.name}
                        className="flex items-center gap-3.5"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-forest/20 bg-paper">
                          <img
                            src={speaker.image}
                            alt={speaker.name}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-charcoal">
                            {speaker.name}
                          </div>
                          <div className="text-xs font-medium text-forest">
                            {speaker.role}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-forest/10 pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                    <BookOpen className="h-3.5 w-3.5 text-brand" />
                    <span>Workshop 0{idx + 1}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-charcoal">
                    {workshop.title}
                  </h3>
                  {workshop.partnerNote && (
                    <p className="mt-1 text-xs font-semibold text-forest">
                      {workshop.partnerNote}
                    </p>
                  )}
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                    {workshop.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="mt-10 border-l-4 border-brand bg-white p-6 shadow-sm">
            <p className="font-serif text-xl italic text-charcoal">
              &ldquo;{SITE_CONFIG.taglines.quote}&rdquo;
            </p>
            <footer className="mt-2 font-mono text-[11px] uppercase tracking-widestCaps text-forest">
              180 Degrees Consulting · IIT (ISM) Dhanbad
            </footer>
          </blockquote>
        </div>
      </section>

      {/* 3. Executive Training '26 */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="03 · Internal Development"
            title="Executive Training '26"
            serifEmphasis="4-module curriculum"
            description="Transitioning Season 2 leaders across global alignment, governance & compliance, leadership dynamics, and standardised digital workspaces."
          />

          <div className="mt-10 grid border border-forest/15 lg:grid-cols-12">
            <div className="divide-y divide-forest/10 border-b border-forest/15 lg:col-span-5 lg:border-b-0 lg:border-r">
              {EXECUTIVE_TRAINING_26.map((mod, idx) => {
                const active = idx === activeExecModule;
                return (
                  <button
                    key={mod.moduleNumber}
                    type="button"
                    onClick={() => setActiveExecModule(idx)}
                    className={`flex w-full items-start gap-4 p-5 text-left transition-colors ${
                      active
                        ? 'bg-forest text-white'
                        : 'bg-white text-charcoal hover:bg-paper'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        active ? 'text-brand-lime' : 'text-forest'
                      }`}
                    >
                      {mod.moduleNumber}
                    </span>
                    <div>
                      <div className="text-sm font-semibold sm:text-base">
                        {mod.title}
                      </div>
                      <p
                        className={`mt-1 line-clamp-2 text-xs ${
                          active ? 'text-white/75' : 'text-charcoal-muted'
                        }`}
                      >
                        {mod.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between bg-paper p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="overflow-hidden border border-forest/15 bg-white">
                  <img
                    src={EXECUTIVE_TRAINING_26[activeExecModule].image}
                    alt={EXECUTIVE_TRAINING_26[activeExecModule].title}
                    className="h-64 w-full object-cover sm:h-72"
                  />
                </div>
                <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                  <Layers className="h-4 w-4 text-brand" />
                  <span>
                    Module{' '}
                    {EXECUTIVE_TRAINING_26[activeExecModule].moduleNumber}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                  {EXECUTIVE_TRAINING_26[activeExecModule].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  {EXECUTIVE_TRAINING_26[activeExecModule].description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-forest/15 pt-4 font-mono text-[11px] text-charcoal-subtle">
                <Users className="h-3.5 w-3.5 text-forest" />
                <span>Executive Capability Series · IIT (ISM) Dhanbad</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
