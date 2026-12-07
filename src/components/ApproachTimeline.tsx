import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileCheck2 } from 'lucide-react';
import { CONSULTING_APPROACH } from '../data/services';

interface ApproachTimelineProps {
  compact?: boolean;
}

export const ApproachTimeline: React.FC<ApproachTimelineProps> = ({
  compact = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeStage = CONSULTING_APPROACH[activeIndex];
  const progressPercent = ((activeIndex + 1) / CONSULTING_APPROACH.length) * 100;

  return (
    <div className="border border-forest/15 bg-white">
      {/* Top Progress & Stage Selector Bar */}
      <div className="border-b border-forest/15 bg-paper-warm/70">
        <div className="h-1 w-full bg-forest/10" aria-hidden="true">
          <div
            className="h-full bg-brand transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div
          className="grid grid-cols-1 divide-y divide-forest/10 sm:grid-cols-5 sm:divide-x sm:divide-y-0"
          role="tablist"
          aria-label="Five-stage consulting process"
        >
          {CONSULTING_APPROACH.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={stage.stageNumber}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-start px-4 py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest sm:px-5 sm:py-5 ${
                  isSelected
                    ? 'bg-forest text-white'
                    : 'bg-transparent text-charcoal hover:bg-white'
                }`}
              >
                <span
                  className={`font-mono text-[11px] uppercase tracking-widestCaps ${
                    isSelected ? 'text-brand-lime' : 'text-forest'
                  }`}
                >
                  Stage {stage.stageNumber}
                </span>
                <span className="mt-1.5 text-sm font-semibold leading-snug">
                  {stage.title}
                </span>
                {!compact && (
                  <span
                    className={`mt-1 text-xs ${
                      isSelected ? 'text-white/75' : 'text-charcoal-subtle'
                    }`}
                  >
                    {stage.subtitle}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.stageNumber}
          role="tabpanel"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.24 }}
          className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
        >
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
              <span>Stage {activeStage.stageNumber}</span>
              <span className="text-charcoal-subtle">/ 05</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              {activeStage.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
              {activeStage.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                className="border border-forest/20 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={activeIndex === CONSULTING_APPROACH.length - 1}
                onClick={() =>
                  setActiveIndex((i) =>
                    Math.min(CONSULTING_APPROACH.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Next Stage</span>
                <ArrowRight className="h-3.5 w-3.5 text-brand-lime" />
              </button>
            </div>
          </div>

          <div className="grid gap-6 border-t border-forest/10 pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                <CheckCircle2 className="h-4 w-4 text-brand" />
                <span>Key Activities</span>
              </div>
              <ul className="mt-4 space-y-3">
                {activeStage.keyActivities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-forest/10 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                <FileCheck2 className="h-4 w-4 text-brand" />
                <span>Expected Output</span>
              </div>
              <ul className="mt-4 space-y-3">
                {activeStage.expectedOutput.map((output) => (
                  <li
                    key={output}
                    className="border-l-2 border-brand/50 bg-paper px-3.5 py-2.5 text-sm text-charcoal"
                  >
                    {output}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
