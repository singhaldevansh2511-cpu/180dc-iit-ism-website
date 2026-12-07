import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Info,
  Sparkles,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { SITE_CONFIG } from '../data/siteConfig';

const GROWTH_PILLARS = [
  {
    number: '01',
    title: 'Structured problem-solving',
    description:
      'Break down ambiguous organisational challenges using hypothesis-driven consulting frameworks.',
  },
  {
    number: '02',
    title: 'Research and analytical thinking',
    description:
      'Conduct primary surveys, stakeholder interviews, competitive benchmarking, and quantitative modelling.',
  },
  {
    number: '03',
    title: 'Strategic decision-making',
    description:
      'Translate raw evidence into practical, implementation-ready recommendations.',
  },
  {
    number: '04',
    title: 'Client communication',
    description:
      'Present weekly checkpoints, executive decks, and written strategy reports to client leadership.',
  },
  {
    number: '05',
    title: 'Team collaboration',
    description:
      'Work inside dedicated 3–6 consultant project teams alongside Project Leads and Directors.',
  },
  {
    number: '06',
    title: 'Leadership',
    description:
      'Progress from Consultant to Team Lead and Executive Board governance through Executive Training.',
  },
  {
    number: '07',
    title: 'Professional consulting experience',
    description:
      'Train to 180DC global standards with mentorship from practitioners at BCG, Bain, Accenture, and Deloitte.',
  },
];

const RECRUITMENT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Official Campus Announcement',
    detail:
      'Recruitment timelines and role openings are announced officially at IIT (ISM) Dhanbad and via our LinkedIn page.',
  },
  {
    step: '02',
    title: 'Application Submission',
    detail:
      'Applicants submit their background, areas of interest, and analytical responses through the official cycle form.',
  },
  {
    step: '03',
    title: 'Structured Assessment / Case Evaluation',
    detail:
      'Shortlisted candidates demonstrate structured problem-solving, analytical reasoning, and communication clarity.',
  },
  {
    step: '04',
    title: 'Personal Interview & Onboarding',
    detail:
      'Selected members join consultant training workshops aligned with 180DC global standards.',
  },
];

const RECRUITMENT_FAQS = [
  {
    q: 'Who is eligible to apply to 180DC IIT (ISM) Dhanbad?',
    a: 'Exact batch and programme eligibility criteria are published by the Executive Board with each recruitment cycle announcement. Our current consultant base spans 21 academic disciplines across IIT (ISM) Dhanbad.',
  },
  {
    q: 'Do I need prior consulting experience before applying?',
    a: 'No prior consulting experience is assumed. All incoming consultants receive structured training workshops covering Consulting 101, profitability, market entry, and supply chain frameworks aligned with 180DC global standards.',
  },
  {
    q: 'Where are active recruitment dates and forms published?',
    a: 'Recruitment cycles, dates, and application links are announced officially through IIT (ISM) Dhanbad campus channels and our LinkedIn page prior to each cycle.',
  },
];

export const RecruitmentPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { recruitment, contact } = SITE_CONFIG;

  return (
    <>
      <PageMeta
        title="Recruitment"
        description="Think Beyond the Classroom. Create Real-World Impact. Learn how students at IIT (ISM) Dhanbad build consulting experience with 180 Degrees Consulting."
      />

      {/* Hero */}
      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Join Our Team · IIT (ISM) Dhanbad
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              {SITE_CONFIG.taglines.recruitmentHeadline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              180 Degrees Consulting at IIT (ISM) Dhanbad brings together analytically driven, purpose-oriented students across 21 disciplines to solve strategic challenges for nonprofits and impact-driven organisations.
            </p>
          </div>
        </div>
      </section>

      {/* Editable Recruitment Announcement Banner */}
      <section className="border-b border-forest/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 border border-forest/20 bg-brand-tint/60 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widestCaps text-forest">
                <Info className="h-4 w-4 text-brand" />
                <span>{recruitment.cycleStatus}</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-medium text-charcoal">
                {recruitment.announcementTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                {recruitment.announcementText}
              </p>
              <p className="mt-2 text-xs font-medium text-forest">
                Eligibility: {recruitment.eligibilityNote}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              {recruitment.isApplicationOpen && recruitment.applicationUrl ? (
                <a
                  href={recruitment.applicationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-deep"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-4 w-4 text-brand-lime" />
                </a>
              ) : (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-deep"
                >
                  <span>{recruitment.applicationCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-brand-lime" />
                </a>
              )}
              <Link
                to="/contact?intent=recruitment"
                className="inline-flex items-center justify-center gap-2 border border-forest/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-forest hover:text-forest"
              >
                <span>Reach Out to Our Team</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Seven Development Opportunities */}
      <section className="border-b border-forest/15 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="01 · What You Develop"
            title="Capabilities built inside"
            serifEmphasis="180DC IIT (ISM) Dhanbad"
            description="Consultants develop seven core capabilities through real client engagements, global training, and national case competitions."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GROWTH_PILLARS.map((item) => (
              <div
                key={item.number}
                className="border border-forest/15 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-forest">
                    {item.number}
                  </span>
                  <Sparkles className="h-4 w-4 text-brand" />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General Process & FAQs */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="02 · Recruitment Process"
                title="Typical selection"
                serifEmphasis="journey"
                description="General overview of how new members join and onboard—specific round formats and dates are published per cycle."
              />
              <div className="mt-8 space-y-4">
                {RECRUITMENT_PROCESS_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="flex gap-4 border border-forest/15 bg-paper p-5"
                  >
                    <span className="font-mono text-sm font-semibold text-forest">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-charcoal">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-charcoal-muted">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="03 · Frequently Asked Questions"
                title="Applicant"
                serifEmphasis="FAQ"
              />
              <div className="mt-8 divide-y divide-forest/15 border border-forest/15 bg-paper">
                {RECRUITMENT_FAQS.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenFaq(open ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left"
                      >
                        <span className="text-sm font-semibold text-charcoal sm:text-base">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-forest transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="border-t border-forest/10 bg-white px-5 py-4 text-sm leading-relaxed text-charcoal-muted">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
