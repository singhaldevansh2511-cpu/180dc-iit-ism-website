export interface OrientationPillar {
  title: string;
  description: string;
}

export interface TrainingWorkshop {
  id: string;
  title: string;
  partnerNote?: string;
  speakers: {
    name: string;
    role: string;
    image: string;
  }[];
  description: string;
}

export interface ExecutiveTrainingModule {
  moduleNumber: string;
  title: string;
  description: string;
  image: string;
}

export const ORIENTATION_2025 = {
  title: 'Official Orientation 2025',
  subtitle: 'Inaugural Campus Launch · IIT (ISM) Dhanbad',
  description:
    "The inaugural orientation event at IIT (ISM) Dhanbad marked the beginning of 180DC's journey on campus, introducing its mission of using consulting as a force for meaningful social impact and student-driven change.",
  tags: ['Diverse Audience', 'Cross-Year Attendance', 'Interactive Session'],
  pillars: [
    {
      title: 'Vision and Mission',
      description:
        "Students were introduced to 180DC's global model and its role in social-impact consulting.",
    },
    {
      title: 'Consulting 101',
      description:
        'An overview of consulting as a discipline and the opportunities available to prospective members.',
    },
    {
      title: 'Guesstimate Exercise',
      description:
        'A live problem-solving exercise gave attendees a first taste of structured analytical thinking.',
    },
  ] as OrientationPillar[],
  images: ['/images/events/orientation-1.png', '/images/events/orientation-2.png'],
};

export const TRAINING_WORKSHOPS: TrainingWorkshop[] = [
  {
    id: 'intro-consulting',
    title: 'Introduction to Consulting',
    speakers: [
      {
        name: 'Abhinav Pratyush',
        role: 'Senior Associate, BCG',
        image: '/images/mentors/abhinav-pratyush.png',
      },
    ],
    description:
      'The inaugural workshop provided participants with an overview of the consulting industry and pathways to building a career within it. Covered key consulting skillsets, industry expectations, and a live case simulation introducing structured problem-solving.',
  },
  {
    id: 'profitability-frameworks',
    title: 'Profitability Frameworks',
    speakers: [
      {
        name: 'Harshit Laddha',
        role: 'Consultant, Bain & Co.',
        image: '/images/mentors/harshit-laddha.png',
      },
    ],
    description:
      'Focused on analysing profitability and applying frameworks to tackle complex business issues. Participants examined revenue and cost drivers, customer and product journeys, and practised hypothesis-driven analysis in case-based discussions.',
  },
  {
    id: 'market-entry-framework',
    title: 'Market Entry Framework',
    speakers: [
      {
        name: 'Md Tarique Noor',
        role: 'Consultant, Accenture',
        image: '/images/events/tarique-noor.png',
      },
    ],
    description:
      'Introduced participants to the frameworks consultants use to assess expansion opportunities. Through a live case study, the session covered market sizing, competitive benchmarking, positioning, and strategic market entry decisions.',
  },
  {
    id: 'consultants-perspective',
    title: "The Consultant's Perspective",
    partnerNote: 'Organised in collaboration with Society of Environmental Science and Engineering (SESE)',
    speakers: [
      {
        name: 'Sanket Keshav',
        role: 'Accenture Strategy',
        image: '/images/events/sanket-keshav.png',
      },
      {
        name: 'Shubham Tripathy',
        role: 'Vector Consulting Group',
        image: '/images/events/shubham-tripathy.png',
      },
    ],
    description:
      'Explored diverse career pathways in consulting, the role of structured consulting frameworks, and the growing importance of Sustainability and ESG Consulting, alongside perspectives on AI, technology, and practical career advice.',
  },
  {
    id: 'supply-chain-basics',
    title: 'Basics of Supply Chain Management',
    speakers: [
      {
        name: 'Gautam K G',
        role: 'Manager, Deloitte',
        image: '/images/events/gautam-kg.png',
      },
    ],
    description:
      'Introduced fundamentals of supply chain management and operational excellence—covering procurement, logistics, distribution, and network optimisation, and demonstrating how consultants diagnose inefficiencies and reduce costs.',
  },
];

export const EXECUTIVE_TRAINING_26: ExecutiveTrainingModule[] = [
  {
    moduleNumber: '01',
    title: 'Foundational Vision & Global Alignment',
    description:
      "Commenced with an intensive orientation aligning new executives with 180DC's global and local identity, strategic roadmap, chapter vision for IIT (ISM) Dhanbad, and future global initiatives.",
    image: '/images/events/exec-train-1.png',
  },
  {
    moduleNumber: '02',
    title: 'Governance, Compliance & Client Acquisition',
    description:
      'Covered operational regulations, Branch License Agreements, chapter preambles, drafting Memorandums of Understanding (MoUs), financial tracking, and data-driven corporate outreach methodologies.',
    image: '/images/events/exec-train-2.png',
  },
  {
    moduleNumber: '03',
    title: 'Leadership Development & Team Dynamics',
    description:
      'Fostered internal team chemistry and equipped emerging leaders with project management frameworks, specialised Team Leader (TL) modules, and strategic feedback loops to resolve client delivery bottlenecks.',
    image: '/images/events/exec-train-3.png',
  },
  {
    moduleNumber: '04',
    title: 'Digital Workspace & System Standardisation',
    description:
      'Optimised operational speed by standardising cloud data workspaces (G-Suite) and unlocking the official brand-compliant asset library for social media, client proposals, MoUs, and legal contracts.',
    image: '/images/events/exec-train-4.png',
  },
];
