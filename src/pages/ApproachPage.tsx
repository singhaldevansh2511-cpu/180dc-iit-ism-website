import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Globe2, Handshake } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ApproachTimeline } from '../components/ApproachTimeline';
import { CONSULTING_APPROACH } from '../data/services';

export const ApproachPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Our Consulting Approach"
        description="Explore 180DC IIT (ISM) Dhanbad's structured five-stage consulting process: Discovery & Scoping, Research & Analysis, Insight Generation, Strategy Formulation, and Delivery & Handoff."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Methodology · Five-Stage Delivery Cycle
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Global Standard.{' '}
              <span className="italic text-brand-lime">Client-Collaborative.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              We follow a structured, five-stage consulting process developed in alignment with 180DC&apos;s globally standardised approach. Every project is iterative, client-collaborative, and outcome-focused.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white">
                <Globe2 className="h-3.5 w-3.5 text-brand-lime" />
                Global Standard Methodology
              </span>
              <span className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white">
                <Handshake className="h-3.5 w-3.5 text-brand-lime" />
                Weekly Structured Client Alignment
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                Interactive Process Explorer
              </div>
              <h2 className="mt-1 text-2xl font-semibold text-charcoal sm:text-3xl">
                Click any stage to inspect activities and outputs
              </h2>
            </div>
            <span className="font-mono text-xs text-charcoal-subtle">
              Stages 01 – 05 · Global 180DC Standard
            </span>
          </div>

          <ApproachTimeline />
        </div>
      </section>

      {/* Complete Vertical Summary Matrix */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
              End-to-End Blueprint
            </div>
            <h2 className="mt-1 font-serif text-3xl font-medium text-charcoal">
              All five stages at a glance
            </h2>
          </div>

          <div className="space-y-4">
            {CONSULTING_APPROACH.map((stage) => (
              <div
                key={stage.stageNumber}
                className="grid gap-6 border border-forest/15 bg-paper p-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                    Stage {stage.stageNumber}
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-charcoal">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {stage.description}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-charcoal-subtle">
                    Key Activities
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-charcoal">
                    {stage.keyActivities.map((a) => (
                      <li key={a} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-4">
                  <div className="font-mono text-[11px] uppercase tracking-widestCaps text-charcoal-subtle">
                    Expected Output
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-charcoal">
                    {stage.expectedOutput.map((o) => (
                      <li
                        key={o}
                        className="border-l-2 border-brand/60 bg-white px-3 py-1.5"
                      >
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-forest bg-forest p-7 text-white sm:p-9">
            <div>
              <h3 className="font-serif text-2xl font-medium">
                Ready to scope an engagement with our team?
              </h3>
              <p className="mt-1 text-sm text-white/80">
                Choose from Insight Sprint (2–4 weeks), Strategy Engagement (6–8 weeks), or Transformation Partnership (&gt;8 weeks).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/services#engagement"
                className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
              >
                <span>Engagement Models</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact?intent=partner"
                className="inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-deep hover:bg-brand-lime"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
