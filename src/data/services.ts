export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTagline: string;
  description: string;
  capabilities: string[];
  outcomeFocus: string;
  iconName:
    | 'LineChart'
    | 'Compass'
    | 'Settings2'
    | 'Leaf'
    | 'Cpu'
    | 'Megaphone';
}

export interface ApproachStage {
  stageNumber: string;
  title: string;
  subtitle: string;
  description: string;
  keyActivities: string[];
  expectedOutput: string[];
}

export interface IndustryDomain {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
  iconName:
    | 'ShoppingBag'
    | 'Zap'
    | 'Cpu'
    | 'Factory'
    | 'HeartHandshake'
    | 'Landmark'
    | 'Building2'
    | 'GraduationCap';
}

export interface EngagementModel {
  id: string;
  number: string;
  title: string;
  duration: string;
  description: string;
  bestFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'market-research',
    number: '01',
    title: 'Market Research & Analysis',
    shortTagline: 'Understand the landscape before entering or expanding.',
    description:
      'Comprehensive market sizing, consumer and competitor profiling, demand analysis, and opportunity identification to support critical business decisions.',
    capabilities: [
      'Market sizing (TAM / SAM / SOM)',
      'Consumer and competitor profiling',
      'Demand analysis',
      'Opportunity identification',
      'Market entry and expansion research',
    ],
    outcomeFocus: 'Decision-ready landscape clarity grounded in primary surveys and structured benchmarking.',
    iconName: 'LineChart',
  },
  {
    id: 'strategy-bd',
    number: '02',
    title: 'Strategy & Business Development',
    shortTagline: 'Define where your organisation wants to go and how to get there.',
    description:
      'Corporate strategy formulation, go-to-market planning, business model evaluation, partnership development, and M&A target analysis tailored to organisational goals.',
    capabilities: [
      'Corporate strategy formulation',
      'Go-to-market (GTM) planning',
      'Business model evaluation',
      'Partnership development',
      'M&A target analysis',
    ],
    outcomeFocus: 'Actionable growth and partnership roadmaps engineered for long-term viability.',
    iconName: 'Compass',
  },
  {
    id: 'operations-process',
    number: '03',
    title: 'Operations & Process Optimisation',
    shortTagline: 'Design leaner, measurable, and more effective operations.',
    description:
      'Streamlining workflows, identifying operational inefficiencies, and implementing data-backed process improvements across organisational functions.',
    capabilities: [
      'Workflow analysis',
      'Identifying inefficiencies & bottlenecks',
      'Process improvement',
      'Operational optimisation',
      'Data-backed efficiency improvements',
    ],
    outcomeFocus: 'Reduced operational friction and clearer accountability across regional and functional teams.',
    iconName: 'Settings2',
  },
  {
    id: 'sustainability-esg',
    number: '04',
    title: 'Sustainability & ESG Consulting',
    shortTagline: 'Align strategy with long-term environmental and social responsibility.',
    description:
      'ESG framework development, sustainability reporting, impact assessments, CSR programme design, and sustainable operations strategy.',
    capabilities: [
      'ESG framework development',
      'Sustainability reporting',
      'Impact assessments',
      'CSR programme design',
      'Sustainable operations strategy',
    ],
    outcomeFocus: 'Measurable social and environmental impact integrated with organisational governance.',
    iconName: 'Leaf',
  },
  {
    id: 'technical-digital',
    number: '05',
    title: 'Technical & Digital Consulting',
    shortTagline: 'Leverage IIT (ISM) technical rigour to solve digital challenges.',
    description:
      "AI application strategy, data analytics pipeline design, digital transformation roadmaps, and technology integration planning backed by IIT (ISM)'s engineering depth.",
    capabilities: [
      'AI application strategy',
      'Data analytics pipeline design',
      'Digital transformation roadmaps',
      'Technology integration planning',
    ],
    outcomeFocus: 'Pragmatic, scalable technology architectures built around real operational workflows.',
    iconName: 'Cpu',
  },
  {
    id: 'marketing-brand',
    number: '06',
    title: 'Marketing & Brand Strategy',
    shortTagline: 'Articulate your identity and reach the right audience effectively.',
    description:
      'Value proposition refinement, brand positioning, stakeholder communication strategy, and integrated marketing planning for impact-driven organisations.',
    capabilities: [
      'Value proposition refinement',
      'Brand positioning',
      'Stakeholder communication',
      'Integrated marketing planning',
    ],
    outcomeFocus: 'Cohesive positioning and multi-channel outreach that strengthen stakeholder trust.',
    iconName: 'Megaphone',
  },
];

export const CONSULTING_APPROACH: ApproachStage[] = [
  {
    stageNumber: '01',
    title: 'Discovery & Scoping',
    subtitle: 'Alignment before execution',
    description:
      "We begin by understanding your organisation — its mission, stakeholders, short-term and long-term goals, and the specific challenge being addressed. Together, we define the project brief, deliverables, timeline, and success metrics. Nothing moves forward without mutual alignment.",
    keyActivities: [
      'Clarify organisational mission, stakeholders, and strategic horizon',
      'Diagnose core problem boundaries and operational constraints',
      'Co-define project brief, workstreams, timeline, and KPIs',
    ],
    expectedOutput: [
      'Signed Project Scoping Brief & Statement of Work',
      'Defined deliverable milestones and weekly cadence calendar',
      'Agreed success metrics and stakeholder interview schedule',
    ],
  },
  {
    stageNumber: '02',
    title: 'Research & Analysis',
    subtitle: 'Primary & secondary rigour',
    description:
      'Our team conducts deep-dive primary and secondary research, stakeholder interviews, competitor benchmarking, market data collection, and literature reviews. We apply structured analytical frameworks and consulting methodologies used by leading global firms to generate actionable insights.',
    keyActivities: [
      'Primary field surveys and structured stakeholder / leadership interviews',
      'Secondary market data collection, policy review, and literature synthesis',
      'Competitor benchmarking and structured hypothesis testing',
    ],
    expectedOutput: [
      'Primary & secondary research repository',
      'Competitive benchmarking matrix & ecosystem map',
      'Mid-cycle research checkpoint presentation',
    ],
  },
  {
    stageNumber: '03',
    title: 'Insight Generation',
    subtitle: 'From raw data to strategic clarity',
    description:
      'Raw data is synthesised into structured insights. We identify patterns, root causes, and opportunities — translating complexity into clear, decision-ready findings that transform analysis into strategic value.',
    keyActivities: [
      'Cross-workstream synthesis and pattern recognition',
      'Root-cause diagnostics and gap identification',
      'Opportunity prioritisation against impact and feasibility',
    ],
    expectedOutput: [
      'Structured diagnostic insight brief',
      'Prioritised opportunity and risk matrix',
      'Validated problem-to-insight narrative for leadership review',
    ],
  },
  {
    stageNumber: '04',
    title: 'Strategy Formulation',
    subtitle: 'Tailored, evidence-backed solutions',
    description:
      "We develop practical, innovative, and sustainable recommendations tailored to your organisation's capacity, context, and goals. Every recommendation is evidence-backed and implementation-ready, ensuring long-term social impact.",
    keyActivities: [
      'Co-create strategic options calibrated to resource and capacity realities',
      'Build quantitative models, pricing frameworks, or operational workflows',
      'Stress-test recommendations for implementation readiness and risk',
    ],
    expectedOutput: [
      'Custom strategic recommendations & financial / operational models',
      'Region- or segment-specific execution playbooks',
      'Prioritised phased action plan',
    ],
  },
  {
    stageNumber: '05',
    title: 'Delivery & Handoff',
    subtitle: 'Execution roadmap & sustained support',
    description:
      'A final presentation is delivered to key stakeholders, accompanied by a comprehensive written report and implementation roadmap. We remain available for follow-up Q&A through project closure and impact monitoring.',
    keyActivities: [
      'Executive presentation to client leadership and stakeholders',
      'Transfer of comprehensive written report, models, and research assets',
      'Post-project Q&A and impact monitoring support',
    ],
    expectedOutput: [
      'Final Stakeholder Presentation Deck',
      'Comprehensive Written Consulting Report & Implementation Roadmap',
      'Post-handoff Q&A and impact tracking support',
    ],
  },
];

export const INDUSTRIES: IndustryDomain[] = [
  {
    id: 'consumer-proptech',
    title: 'Consumer Goods & PropTech',
    summary: 'Helping consumer brands and property-technology ventures unlock demand and sharper positioning.',
    capabilities: [
      'Market entry and expansion',
      'Client profiling and targeting',
      'Product-market fit analysis',
      'Go-to-market strategy',
      'Competitive landscape mapping',
    ],
    iconName: 'ShoppingBag',
  },
  {
    id: 'energy-sustainability',
    title: 'Energy & Sustainability',
    summary: 'Advising on decarbonisation, renewables research, and ESG compliance grounded in IIT (ISM) energy heritage.',
    capabilities: [
      'ESG strategy and reporting',
      'Renewables market research',
      'Carbon impact assessment',
      'Sustainable operations',
      'Green finance advisory',
    ],
    iconName: 'Zap',
  },
  {
    id: 'tech-startups',
    title: 'Technology & Startups',
    summary: 'Supporting technology ventures with AI/ML planning, SaaS economics, and scalable product strategies.',
    capabilities: [
      'Digital transformation strategy',
      'AI/ML application planning',
      'Data analytics and automation',
      'Product strategy',
      'SaaS business model analysis',
    ],
    iconName: 'Cpu',
  },
  {
    id: 'manufacturing-industrial',
    title: 'Manufacturing & Industrial',
    summary: 'Driving procurement efficiency, feasibility analysis, and supply chain resilience for industrial operations.',
    capabilities: [
      'Feasibility studies',
      'Supply chain analysis',
      'Operational efficiency',
      'Market benchmarking',
      'Procurement strategy',
    ],
    iconName: 'Factory',
  },
  {
    id: 'ngos-social-enterprises',
    title: 'NGOs & Social Enterprises',
    summary: 'Strengthening programme impact, fundraising architectures, and campus/volunteer networks.',
    capabilities: [
      'Impact assessment',
      'Donor management systems',
      'Fundraising strategy',
      'Volunteer acquisition',
      'Programme effectiveness analysis',
      'Grant proposal support',
    ],
    iconName: 'HeartHandshake',
  },
  {
    id: 'financial-services',
    title: 'Financial Services',
    summary: 'Structured financial modelling, CSR strategy, sustainable finance, and M&A evaluation.',
    capabilities: [
      'Financial modelling',
      'Investment analysis',
      'Sustainable finance',
      'CSR strategy',
      'M&A research',
    ],
    iconName: 'Landmark',
  },
  {
    id: 'government-public',
    title: 'Government & Public Sector',
    summary: 'Evidence-based policy research, public programme design, and impact measurement frameworks.',
    capabilities: [
      'Policy research and analysis',
      'Revenue recovery strategy',
      'Public programme design and evaluation',
      'Impact measurement frameworks',
    ],
    iconName: 'Building2',
  },
  {
    id: 'education-edtech',
    title: 'Education & EdTech',
    summary: 'Researching learner markets, institutional partnerships, and sustainable growth strategies.',
    capabilities: [
      'Market research',
      'Competitive analysis',
      'Growth strategy',
      'Product positioning',
      'Partnership development',
    ],
    iconName: 'GraduationCap',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'insight-sprint',
    number: '01',
    title: 'Insight Sprint',
    duration: '2–4 weeks',
    description:
      'Focused research, competitive analysis, or market scoping designed to answer a specific strategic question quickly and rigorously.',
    bestFor: 'Rapid market validation, expo readiness, or targeted competitive intelligence.',
  },
  {
    id: 'strategy-engagement',
    number: '02',
    title: 'Strategy Engagement',
    duration: '6–8 weeks',
    description:
      'Full consulting cycle spanning discovery, primary & secondary research, structured analysis, strategy formulation, and final executive delivery.',
    bestFor: 'Go-to-market planning, operational improvement, or programme effectiveness.',
  },
  {
    id: 'transformation-partnership',
    number: '03',
    title: 'Transformation Partnership',
    duration: 'More than 8 weeks',
    description:
      'Comprehensive engagements involving multiple parallel workstreams, extensive stakeholder interviews, and detailed implementation planning.',
    bestFor: 'Multi-region evaluations, full-scale revenue models, and institutional partnerships.',
  },
];

export const ENGAGEMENT_INCLUSIONS: string[] = [
  'Dedicated team of 3–6 handpicked consultants',
  'Project Lead and Director oversight from start to finish',
  'Weekly structured client meetings',
  'Professional research reports and presentation decks',
  'Data-backed analysis using industry-standard frameworks',
  'Custom deliverables scoped to your specific context',
  'Industry mentorship through the 180DC global network',
  'Access to insights from the 180DC worldwide project database',
  'Post-project implementation guidance and Q&A support',
];
