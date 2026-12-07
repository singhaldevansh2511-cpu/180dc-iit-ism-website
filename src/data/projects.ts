export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  client: string;
  subtitle: string;
  sector: string;
  duration: string;
  featured: boolean;
  logoImage: string;
  heroImage?: string;
  overview: string;
  challenge: string;
  methodology: string[];
  deliverables: string[];
  useCases?: string[];
  metrics: ProjectMetric[];
  sourceNote: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'space-era-germany',
    number: '01',
    client: 'Space Era Germany',
    subtitle: 'European B2B Expansion & Indo-German Accelerator Architecture',
    sector: 'PropTech, 3D Visualisation & Education Accelerator',
    duration: '12 Weeks',
    featured: true,
    logoImage: '/images/projects/space-era-logo.png',
    heroImage: '/images/projects/space-era-hero.png',
    overview:
      'Space Era Germany is a 3D visualisation and architectural rendering studio serving real estate, smart city, and construction clients across Europe. It also operates a premium 15-day Indo-German industry accelerator for Masters and PhD scholars.',
    challenge:
      'Ahead of a major Global Real Estate Expo in Germany featuring 80+ real-estate and construction companies, Space Era needed data-driven client prioritisation, tailored B2B pitch assets, and a validated feasibility and revenue blueprint for scaling its student exchange accelerator.',
    methodology: [
      'Mapped 70+ potential enterprise clients across the German real estate and construction ecosystem.',
      'Identified high-potential enterprise use cases for 3D visualisation, AR/VR environments, simulations, and digital twins.',
      'Conducted primary research across 79 respondents to evaluate the 15-day Indo-German student exchange programme.',
      'Executed competitive gap analysis and structured revenue and pricing modelling for long-term scalability.',
    ],
    deliverables: [
      'Mapped 70+ potential clients and high-value applications for 3D visualisation, AR/VR, simulations, and digital twin solutions',
      'Customised pitch decks and client-specific strategy reports ahead of the Global Real Estate Expo',
      'Primary research feasibility landscape across programme experience, pricing, academic credibility, and brand trust (79 respondents)',
      'Complete revenue and pricing model, competitive gap analysis, and scalability architecture',
    ],
    useCases: [
      'Real-estate & smart city projects',
      'Industrial plant planning & safety visualisation',
      'Crowd movement & traffic simulations',
      'Investor presentations & government approval workflows',
    ],
    metrics: [
      { value: '70+', label: 'Potential Clients Analysed' },
      { value: '80+', label: 'Expo Companies Scoped' },
      { value: '79', label: 'Primary Survey Respondents' },
      { value: '30+', label: 'Consultants Mobilised' },
      { value: '12 Weeks', label: 'Project Timeframe' },
    ],
    sourceNote: '2026 Proposal (Page 9) & Annual Report 2025–2026 (Page 8)',
  },
  {
    id: 'cry-india',
    number: '02',
    client: 'CRY: Child Rights and You',
    subtitle: 'Multi-Region Programme Impact Assessment & Campus Network Strategy',
    sector: 'NGOs & Child Rights Social Impact',
    duration: '10 Weeks',
    featured: true,
    logoImage: '/images/projects/cry-logo.png',
    heroImage: '/images/projects/cry-hero.png',
    overview:
      "CRY (Child Rights and You) is one of India's most established child rights organisations. 180DC IIT (ISM) Dhanbad partnered with CRY on a strategic consulting engagement to strengthen programme effectiveness and expand its college outreach network.",
    challenge:
      'Evaluate CRLP and college engagement programmes across multiple Indian regions, diagnose operational bottlenecks, benchmark against peer organisations, and build region-specific solution frameworks.',
    methodology: [
      'Compiled quantitative and qualitative impact assessments across 4 programme formats in 4 regions over 3 strategic planning cycles.',
      'Conducted SWOT analysis and competitive benchmarking against 12+ peer social-sector organisations.',
      'Executed internal stakeholder interviews and structured qualitative interviews with Regional Heads.',
      'Evaluated 40+ colleges for strategic partnerships to expand CRY’s campus engagement network.',
    ],
    deliverables: [
      'Data-driven impact reports across 4 programme formats and 4 regions over 3 strategic planning cycles',
      'SWOT analysis and competitive benchmarking against 12+ peer organisations',
      'Primary research & internal stakeholder diagnostics identifying 5+ operational gaps',
      'Region-specific solution frameworks built from structured Regional Head interviews',
      'Partnership mapping and evaluation of 40+ colleges for network expansion',
    ],
    metrics: [
      { value: '4', label: 'Regions Covered' },
      { value: '4', label: 'Programme Formats' },
      { value: '12+', label: 'Peer Orgs Benchmarked' },
      { value: '40+', label: 'Colleges Mapped' },
      { value: '5+', label: 'Operational Gaps Identified' },
      { value: '10 Weeks · 5', label: 'Duration & Core Consultants' },
    ],
    sourceNote: '2026 Proposal (Page 10) & Annual Report 2025–2026 (Page 9)',
  },
  {
    id: 'idc-consulting',
    number: '03',
    client: 'iDC (Innovation & Design Consultancy)',
    subtitle: 'Post-COVID Consultative Business Outreach Engine',
    sector: 'Digital Marketing & Creative Services',
    duration: 'Season 1 Engagement',
    featured: false,
    logoImage: '/images/projects/idc-logo.png',
    overview:
      'iDC is a digital marketing agency restarting operations after COVID, building on prior market presence across Dhanbad, Mumbai, and Dubai.',
    challenge:
      'Re-establish an active commercial pipeline rapidly with credible, consultative client conversations rather than generic cold outreach.',
    methodology: [
      'Designed a structured consultative outreach cadence targeting 100 businesses per week.',
      'Paired telephonic outreach with tailored business analysis documents for prospective clients.',
      'Instituted disciplined multi-stage follow-up protocols to track conversion readiness.',
    ],
    deliverables: [
      'High-volume consultative outreach targeting 100 businesses per week',
      'Structured telephonic outreach playbooks',
      'Bespoke business analysis documents for prospect engagement',
      'Rigorous follow-up and pipeline tracking protocols',
    ],
    metrics: [
      { value: '100 / wk', label: 'Businesses Targeted' },
      { value: '3 Cities', label: 'Historical Footprint (Dhanbad, Mumbai, Dubai)' },
    ],
    sourceNote: 'Annual Report 2025–2026 (Page 9)',
  },
  {
    id: 'buzzhive-campaigns',
    number: '04',
    client: 'BuzzHive Digital Campaigns',
    subtitle: 'Dual-Track Market Expansion in Bangalore',
    sector: 'Creator Economy & MarTech Platform',
    duration: 'Season 1 Engagement',
    featured: false,
    logoImage: '/images/projects/buzzhive-logo.png',
    overview:
      'BuzzHive is a platform enabling collaborations between businesses and content creators.',
    challenge:
      'Scale two-sided marketplace liquidity simultaneously—onboarding both brands and creators—while entering the competitive Bangalore market.',
    methodology: [
      'Architected a dual-track outreach model separating business acquisition and creator acquisition into dedicated workstreams.',
      'Executed stakeholder mapping across target brand categories and creator cohorts in Bangalore.',
      'Managed end-to-end communication workflows and multi-channel follow-ups.',
    ],
    deliverables: [
      'Bangalore market expansion execution support',
      'Dual-track outreach model (dedicated Business Outreach & Creator Outreach teams)',
      'Stakeholder mapping across both marketplace sides',
      'Communication management and multi-channel follow-up cadences',
    ],
    metrics: [
      { value: 'Dual-Track', label: 'Business + Creator Model' },
      { value: 'Bangalore', label: 'Expansion Market' },
    ],
    sourceNote: 'Annual Report 2025–2026 (Page 9)',
  },
];
