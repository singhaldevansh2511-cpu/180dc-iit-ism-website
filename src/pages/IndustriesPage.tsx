import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { DomainIcon } from '../components/DomainIcon';
import { INDUSTRIES } from '../data/services';

export const IndustriesPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIES[0].id);
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <PageMeta
        title="Industries & Domains"
        description="Explore all eight industry and social-sector domains served by 180DC IIT (ISM) Dhanbad, from Energy & Sustainability to NGOs, PropTech, Financial Services, and Public Sector."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Domains, Industries &amp; Project Areas
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Eight priority sectors{' '}
              <span className="italic text-brand-lime">across impact &amp; enterprise.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              We work across a wide range of sectors—combining IIT (ISM) Dhanbad&apos;s technical heritage in energy, engineering, and analytics with social-impact consulting rigour.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, idx) => {
              const isExpanded = selectedId === industry.id;
              return (
                <div
                  key={industry.id}
                  className={`flex flex-col justify-between border transition-colors ${
                    isExpanded
                      ? 'border-forest bg-white shadow-sm'
                      : 'border-forest/15 bg-white hover:border-forest/40'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center border ${
                          isExpanded
                            ? 'border-forest bg-forest text-brand-lime'
                            : 'border-forest/15 bg-paper text-forest'
                        }`}
                      >
                        <DomainIcon name={industry.iconName} />
                      </div>
                      <span className="font-mono text-xs text-charcoal-subtle">
                        0{idx + 1}
                      </span>
                    </div>

                    <h2 className="mt-5 text-lg font-semibold text-charcoal">
                      {industry.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                      {industry.summary}
                    </p>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setSelectedId(isExpanded ? '' : industry.id)
                      }
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-forest hover:underline"
                    >
                      <span>{isExpanded ? 'Hide Focus Areas' : 'Inspect Focus Areas'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.ul
                          initial={
                            shouldReduceMotion ? false : { height: 0, opacity: 0 }
                          }
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={
                            shouldReduceMotion
                              ? undefined
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.22 }}
                          className="mt-4 space-y-2 overflow-hidden border-t border-forest/10 pt-4"
                        >
                          {industry.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2 text-xs leading-snug text-charcoal"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="border-t border-forest/10 bg-paper px-6 py-3">
                    <Link
                      to="/contact?intent=partner"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
                    >
                      <span>Enquire in this domain</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
