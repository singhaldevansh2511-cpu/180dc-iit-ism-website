export interface HostedCompetition {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  stats: { value: string; label: string }[];
  highlights: { label: string; title: string; body: string }[];
  images: string[];
}

export interface CaseCompetitionWin {
  id: string;
  year: string;
  competition: string;
  institution: string;
  result: string;
  category: 'Podium' | 'Finalist';
  caseFocus: string;
  summary: string;
  keyHighlights: string[];
  image: string;
}

export const HOSTED_COMPETITIONS: HostedCompetition[] = [
  {
    id: 'nexus-25',
    title: "NEXUS '25",
    subtitle: 'IIT (ISM) Dhanbad × NIT Trichy Cross-Institute Flagship Competition',
    year: '2025',
    stats: [
      { value: '2,600+', label: 'Participants' },
      { value: '3', label: 'Competition Rounds' },
      { value: '2', label: 'Premier Institutes' },
    ],
    highlights: [
      {
        label: '01 · Response',
        title: 'An Overwhelming Response',
        body: 'Registrations opened and 2,600+ participants poured in right in the middle of exam season, supported by a structured communication and evaluation ecosystem built under pressure.',
      },
      {
        label: '02 · Competition',
        title: 'Three Rounds of Extraordinary Talent',
        body: 'Beginning with the Quiz Round, progressing through an intensive Case Study evaluation, and culminating in the Final Presentation Round.',
      },
      {
        label: '03 · Execution',
        title: 'Cross-Institute Collaboration',
        body: 'Bridging IIT (ISM) Dhanbad and NIT Trichy required sustained cross-institute collaboration, extensive planning, and stakeholder alignment.',
      },
    ],
    images: ['/images/events/nexus-1.png', '/images/events/nexus-2.png'],
  },
  {
    id: 'consultrix-25',
    title: 'CONSULTRIX 2025',
    subtitle: "Pan-India Consulting Case Study Competition at Concetto '25",
    year: '2025',
    stats: [
      { value: '1,800+', label: 'Registrations' },
      { value: '3', label: 'Rounds' },
      { value: "Concetto '25", label: 'Annual Tech Fest Host' },
    ],
    highlights: [
      {
        label: 'Pan-India Reach',
        title: 'Cross-Disciplinary Participation',
        body: 'Consultrix 2025 drew 1,800+ registrations from students across diverse disciplines and institutions nationwide.',
      },
      {
        label: 'Industry Rigour',
        title: 'Applied Strategic Problem-Solving',
        body: "Tested structured analytical thinking across three rounds while giving participants industry-relevant consulting exposure as part of Concetto '25.",
      },
    ],
    images: [
      '/images/events/consultrix-team.png',
      '/images/events/consultrix-slide.png',
      '/images/events/consultrix-banner.png',
    ],
  },
];

export const NATIONAL_CASE_WINS: CaseCompetitionWin[] = [
  {
    id: 'icc-iit-kgp',
    year: '2026',
    competition: 'Indian Case Challenge 2026',
    institution: 'IIT Kharagpur',
    result: 'National Finalists',
    category: 'Finalist',
    caseFocus: 'Case: Hindustan Unilever Limited (HUL)',
    summary:
      "Addressed HUL's sachet-buying habit among rural customers—where 40% of revenue was stuck in low-margin, high-cost transactions—by proposing portfolio demerging, a Refill Pack Strategy, and Saathi, a B2C quick-commerce app built on HUL's existing Shikhar infrastructure that nearly doubled net profit per order.",
    keyHighlights: [
      'Portfolio demerging recommendation',
      'Refill Pack Strategy migrating rural buyers out of sachets',
      'Saathi B2C q-commerce app leveraging Shikhar infrastructure',
    ],
    image: '/images/events/icc-kgp.png',
  },
  {
    id: 'casequesta-bits',
    year: '2026',
    competition: 'CaseQuesta 2026',
    institution: 'BITS Pilani',
    result: '3rd Place',
    category: 'Podium',
    caseFocus: '24-Hour Case Sprint · Competed against IIMs & International Team',
    summary:
      'Arriving at Pilani at 6 AM with no sleep, the team conducted 50+ ground surveys, 12 interview videos, LinkedIn campaigns, and built a working prototype in 24 hours. They developed FRAME, a behavioural-science-backed financial tool for first-salary professionals navigating financial anxiety and guilt-driven spending.',
    keyHighlights: [
      'FRAME behavioural-science financial tool & working prototype',
      '50+ ground surveys and 12 interview videos in 24 hours',
      'Podium finish competing against IIMs and an international team',
    ],
    image: '/images/events/casequesta-bits.png',
  },
  {
    id: 'fiscal-phoenix-srcc',
    year: '2026',
    competition: 'Fiscal Phoenix 2026',
    institution: 'SRCC, Delhi University',
    result: '2nd Place',
    category: 'Podium',
    caseFocus: 'Finance & M&A Valuation · Solo Representation',
    summary:
      "Built a full financial model from scratch covering WACC, earn-out structures, and terminal multiples across three slides—defended solo, including a surprise press release crisis 60 minutes before finals as BBL's spokesperson.",
    keyHighlights: [
      'Financial model built from scratch (WACC, earn-outs, terminal multiples)',
      '60-minute crisis simulation as BBL spokesperson',
      'Solo representation from IIT (ISM) Dhanbad at SRCC',
    ],
    image: '/images/events/fiscal-phoenix-srcc.png',
  },
  {
    id: 'consulthalon-iit-bhu',
    year: '2026',
    competition: 'Consulthalon 2026',
    institution: 'IIT BHU',
    result: 'Finalists',
    category: 'Finalist',
    caseFocus: 'Quick Commerce & Sustainability (FlashKart)',
    summary:
      'Tackled weak unit economics and unsustainable delivery costs for FlashKart by proposing rider income protection mechanisms, Pulse Batching to reduce empty runs, smarter dark-store placement optimisation, and a loyalty wallet system.',
    keyHighlights: [
      'Rider income protection & Pulse Batching to reduce empty runs',
      'Dark-store placement optimisation',
      'Loyalty wallet system to lift order frequency and retention',
    ],
    image: '/images/events/consulthalon-bhu.png',
  },
  {
    id: 'share-iit-kanpur',
    year: '2026',
    competition: 'ShARE Global Case Competition 2026',
    institution: 'IIT Kanpur',
    result: 'Finalists',
    category: 'Finalist',
    caseFocus: 'Global Stage · Structured Problem-Solving Under Time Pressure',
    summary:
      'Competing among top national teams, the team brought structure and clarity to an ambiguous business problem under intense time pressure, earning a place among finalists on a global stage.',
    keyHighlights: [
      'Structured problem-solving on an ambiguous global business challenge',
      'Recognised for communication clarity under intense time constraints',
    ],
    image: '/images/events/share-kanpur.png',
  },
  {
    id: 'case-cade-srcc',
    year: '2026',
    competition: 'Case Cade 2026',
    institution: 'SRCC, Delhi University',
    result: '2nd Place',
    category: 'Podium',
    caseFocus: 'Private Equity Fund Strategy · Solo Entry',
    summary:
      "Presented Ridgeway Capital, a mid-market PE fund thesis targeting India's underserved ₹50–300Cr revenue white space in three slides and six minutes, alongside a last-minute crisis scenario.",
    keyHighlights: [
      'Ridgeway Capital mid-market PE fund thesis (₹50–300Cr revenue white space)',
      'Three-slide, six-minute solo executive defence plus crisis response',
    ],
    image: '/images/events/case-cade-srcc.png',
  },
];
