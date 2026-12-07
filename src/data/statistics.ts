/**
 * Editable statistics module.
 *
 * IMPORTANT DATA INTEGRITY NOTE:
 * The 2026 Proposal and the 2025–2026 Annual Report cite different global 180DC
 * figures. Both datasets are preserved separately with explicit source attribution
 * and flagged for verification of the latest official 180DC Global figures prior
 * to publication.
 */

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface GlobalStatDataset {
  id: 'proposal-2026' | 'annual-report-2025-26';
  sourceLabel: string;
  documentReference: string;
  summary: string;
  stats: StatItem[];
}

export const BRANCH_STATISTICS = {
  sourceLabel: '180DC IIT Dhanbad Proposal (2026)',
  editableNote:
    'Branch-level proposal metrics are maintained in src/data/statistics.ts and should be reviewed by the Executive Board at each cycle.',
  stats: [
    {
      id: 'branch-consultants',
      value: 45,
      suffix: '+',
      label: 'Consultants',
      detail: 'Analytically driven student consultants trained to 180DC global standards.',
    },
    {
      id: 'branch-disciplines',
      value: 21,
      suffix: '',
      label: 'Disciplines',
      detail: 'Cross-functional academic representation across IIT (ISM) Dhanbad.',
    },
    {
      id: 'iit-heritage',
      value: 100,
      suffix: ' Years',
      label: 'of IIT (ISM) Heritage',
      detail: 'Founded in 1926 — a century of engineering and analytical excellence.',
    },
  ] as StatItem[],
};

export const GLOBAL_STAT_DATASETS: GlobalStatDataset[] = [
  {
    id: 'proposal-2026',
    sourceLabel: '2026 Proposal Figures',
    documentReference: '2026 Chapter Partnership Proposal',
    summary:
      'Figures cited in the 2026 IIT Dhanbad Partnership Proposal for the global 180 Degrees Consulting network.',
    stats: [
      {
        id: 'prop-branches',
        value: 190,
        suffix: '+',
        label: 'Branches',
        detail: 'University chapters operating worldwide (2026 Proposal).',
      },
      {
        id: 'prop-countries',
        value: 40,
        suffix: '+',
        label: 'Countries',
        detail: 'Global geographic footprint (2026 Proposal).',
      },
      {
        id: 'prop-nonprofits',
        value: 5000,
        suffix: '+',
        label: 'Nonprofits Empowered',
        detail: 'Social impact organisations served globally (2026 Proposal).',
      },
      {
        id: 'prop-consultants',
        value: 60000,
        suffix: '+',
        label: 'Consultants',
        detail: 'Total global student consultant alumni & network (2026 Proposal).',
      },
      {
        id: 'prop-projects',
        value: 7800,
        suffix: '+',
        label: 'Projects',
        detail: 'Consulting engagements completed worldwide (2026 Proposal).',
      },
    ],
  },
  {
    id: 'annual-report-2025-26',
    sourceLabel: '2025–2026 Annual Report Figures',
    documentReference: 'Season 1 (2025–2026) Annual Report',
    summary:
      'Figures cited in the Season 1 (2025–2026) Annual Report chapter overview.',
    stats: [
      {
        id: 'ar-branches',
        value: 200,
        suffix: '+',
        label: 'Global Branches',
        detail: 'University branches worldwide (Annual Report 2025–26).',
      },
      {
        id: 'ar-countries',
        value: 35,
        suffix: '+',
        label: 'Countries',
        detail: 'Countries with active 180DC chapters (Annual Report 2025–26).',
      },
      {
        id: 'ar-consultants',
        value: 10000,
        suffix: '+',
        label: 'Student Consultants',
        detail: 'Active student consultants worldwide (Annual Report 2025–26).',
      },
    ],
  },
];

export const GLOBAL_STATS_VERIFICATION_NOTICE =
  'Verification Notice: The 2026 Proposal and 2025–2026 Annual Report record differing global 180DC network totals (e.g., 190+ vs. 200+ branches; 40+ vs. 35+ countries; 60,000+ cumulative vs. 10,000+ active consultants). Both source datasets are preserved separately here and should be verified against the latest official 180DC Global registry before final publication.';
