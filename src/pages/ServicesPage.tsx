import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Plus, Minus } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { DomainIcon } from '../components/DomainIcon';
import {
  ENGAGEMENT_INCLUSIONS,
  ENGAGEMENT_MODELS,
  SERVICES,
} from '../data/services';

export const ServicesPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(SERVICES[0].id);
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <PageMeta
        title="Our Services & Engagement Models"
        description="Explore 180DC IIT (ISM) Dhanbad's six consulting practices and three flexible client engagement models from Insight Sprints to Transformation Partnerships."
      />

      {/* Page Header */}
      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Practice Areas &amp; Client Engagements
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Research-backed solutions{' '}
              <span className="italic text-brand-lime">
                tailored to your context.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              We provide consulting solutions tailored to each client&apos;s unique context—from focused research sprints to full-cycle strategic engagements across six core areas.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Expandable Services Matrix */}
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="01 · Six Core Services"
            title="Select a practice area to"
            serifEmphasis="inspect capabilities"
            description="Every engagement draws from structured consulting frameworks and IIT (ISM) Dhanbad's interdisciplinary analytical talent."
          />

          <div className="mt-10 divide-y divide-forest/15 border border-forest/15 bg-white">
            {SERVICES.map((service) => {
              const isOpen = expandedId === service.id;
              return (
                <div key={service.id} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedId(isOpen ? '' : service.id)
                    }
                    className={`flex w-full items-center justify-between gap-4 px-5 py-6 text-left transition-colors sm:px-8 ${
                      isOpen
                        ? 'bg-forest text-white'
                        : 'bg-white text-charcoal hover:bg-paper'
                    }`}
                  >
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-sm ${
                          isOpen ? 'text-brand-lime' : 'text-forest'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center border ${
                          isOpen
                            ? 'border-white/25 bg-white/10 text-brand-lime'
                            : 'border-forest/15 bg-paper text-forest'
                        }`}
                      >
                        <DomainIcon name={service.iconName} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold sm:text-xl">
                          {service.title}
                        </h3>
                        <p
                          className={`mt-0.5 text-xs sm:text-sm ${
                            isOpen ? 'text-white/75' : 'text-charcoal-muted'
                          }`}
                        >
                          {service.shortTagline}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center border ${
                        isOpen
                          ? 'border-white/25 text-brand-lime'
                          : 'border-forest/20 text-forest'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          shouldReduceMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-forest/10 bg-paper"
                      >
                        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
                          <div className="lg:col-span-5">
                            <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                              Practice Mandate
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                              {service.description}
                            </p>
                            <div className="mt-5 border-l-2 border-brand bg-white px-4 py-3 text-xs leading-relaxed text-charcoal">
                              <strong className="font-semibold text-forest">
                                Expected Value:{' '}
                              </strong>
                              {service.outcomeFocus}
                            </div>
                          </div>

                          <div className="lg:col-span-7">
                            <div className="font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                              Deliverable &amp; Analytical Scope
                            </div>
                            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                              {service.capabilities.map((cap) => (
                                <div
                                  key={cap}
                                  className="flex items-start gap-2.5 border border-forest/15 bg-white p-3.5 text-sm text-charcoal"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                                  <span>{cap}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Models Section */}
      <section id="engagement" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="02 · Engagement Models"
            title="How organisations"
            serifEmphasis="work with 180DC"
            description="Three structured engagement formats calibrated to your timeline, scope complexity, and strategic priorities."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.id}
                className="flex flex-col justify-between border border-forest/20 bg-forest p-7 text-white"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <span className="font-mono text-xs text-brand-lime">
                      MODEL {model.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white">
                      <Clock className="h-3 w-3 text-brand-lime" />
                      {model.duration}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-white sm:text-3xl">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {model.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-white/15 pt-4 text-xs text-white/75">
                  <span className="font-mono uppercase tracking-wider text-brand-lime">
                    Best suited for:{' '}
                  </span>
                  {model.bestFor}
                </div>
              </div>
            ))}
          </div>

          {/* What Every Engagement Provides */}
          <div className="mt-12 border border-forest/15 bg-paper p-7 sm:p-10">
            <div className="flex flex-col gap-4 border-b border-forest/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                  Standard Quality Guarantee
                </div>
                <h3 className="mt-1 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                  What Every Engagement Provides
                </h3>
              </div>
              <Link
                to="/contact?intent=partner"
                className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-lime" />
              </Link>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ENGAGEMENT_INCLUSIONS.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-start gap-3 border border-forest/10 bg-white p-4"
                >
                  <span className="font-mono text-xs font-medium text-forest">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-charcoal">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-forest/15 pt-6">
              <p className="text-sm text-charcoal-muted">
                Want to understand how our five-stage consulting cycle runs week by week?
              </p>
              <Link
                to="/approach"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
              >
                <span>Explore Our Consulting Approach</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
