/**
 * Editable Team, Founding Members, Passing Batch, and Mentors directory.
 *
 * IMPORTANT SOURCE SEPARATION:
 * - Current Executive Team: Incoming Executive Board listed in the 2025–2026
 *   Annual Report (p. 19) & 2026 Proposal (p. 11).
 * - Founding Team & Passing Batch: Historical Season 1 founders & departing
 *   executive leaders from the 2025–2026 Annual Report (p. 3, p. 15–16).
 * - Mentors: Verified mentor lineup from the 2026 Proposal (p. 12).
 *
 * Only verified emails and LinkedIn URLs found in the source PDFs are included.
 */

export interface ExecutiveMember {
  id: string;
  name: string;
  position: string;
  department: 'Leadership' | 'Business Development' | 'Consulting' | 'Marketing' | 'Finance & Legal';
  image: string;
  email?: string;
  linkedinUrl?: string;
}

export interface FoundingMember {
  id: string;
  name: string;
  season1Role?: string;
  image: string;
}

export interface PassingBatchReflection {
  id: string;
  name: string;
  role: string;
  image: string;
  transformationAnswer: string;
  farewellMessage: string;
  threeWords: string;
}

export interface MentorProfile {
  id: string;
  name: string;
  designation: string;
  organisation: string;
  image: string;
  relationshipNote?: string;
}

export const EXECUTIVE_TEAM_META = {
  cohortLabel: 'Current Executive Board (Transitioned for Season 2 · 2026)',
  groupPhoto: '/images/team/exec-group.png',
  intro:
    'Welcomed at the close of Season 1, the Executive Board carries forward the vision, governance, and consulting rigour established at IIT (ISM) Dhanbad.',
};

export const EXECUTIVE_TEAM: ExecutiveMember[] = [
  {
    id: 'aswanth-balaji',
    name: 'Aswanth Balaji',
    position: 'President',
    department: 'Leadership',
    image: '/images/team/aswanth-balaji.png',
  },
  {
    id: 'shubhe-aditya',
    name: 'Shubhe Aditya',
    position: 'Vice President, Operations',
    department: 'Leadership',
    image: '/images/team/shubhe-aditya.png',
  },
  {
    id: 'khushi-jha',
    name: 'Khushi Jha',
    position: 'Vice President, Business',
    department: 'Leadership',
    image: '/images/team/khushi-jha.png',
  },
  {
    id: 'tanya-singh',
    name: 'Tanya Singh',
    position: 'Business Development Director',
    department: 'Business Development',
    image: '/images/team/tanya-singh.png',
    email: 'tanyasingh@180dc.org',
    linkedinUrl: 'https://www.linkedin.com/in/tanya-singh-608446320/',
  },
  {
    id: 'aakarsh-singh',
    name: 'Aakarsh Singh',
    position: 'Business Development Director',
    department: 'Business Development',
    image: '/images/team/aakarsh-singh.png',
    email: 'aakarshsingh@180dc.org',
    linkedinUrl: 'https://www.linkedin.com/in/aakarsh-singh-a23389312/',
  },
  {
    id: 'deepak-kumar',
    name: 'Deepak Kumar',
    position: 'Consulting Director',
    department: 'Consulting',
    image: '/images/team/deepak-kumar.png',
  },
  {
    id: 'muskan',
    name: 'Muskan',
    position: 'Marketing Director',
    department: 'Marketing',
    image: '/images/team/muskan.png',
  },
  {
    id: 'satyam-bhatt',
    name: 'Satyam Bhatt',
    position: 'Finance & Legal Director',
    department: 'Finance & Legal',
    image: '/images/team/satyam-bhatt.png',
  },
];

export const FOUNDING_STORY = {
  headline: 'Bringing 180 Degrees Consulting to IIT (ISM) Dhanbad',
  narrative:
    "Driven by a shared belief in the power of consulting to create real-world impact, the founding team of 180 Degrees Consulting, IIT (ISM) Dhanbad took the bold step of bringing one of the world's largest student consulting organisations to their campus in 2025. They built the chapter from the ground up—establishing its culture, processes, and values while inspiring a generation of students to think beyond the classroom.",
  milestones: [
    {
      step: '01',
      label: 'Global Charter & GLT Interview',
      text: 'The founding team authored the chapter proposal and impressed the 180DC Global Leadership Team (GLT) to establish the IIT (ISM) Dhanbad branch.',
    },
    {
      step: '02',
      label: 'Inaugural Orientation & Talent',
      text: 'Hosted the inaugural campus orientation and built a multidisciplinary cohort of 45+ consultants spanning 21 academic disciplines.',
    },
    {
      step: '03',
      label: 'Client Impact & National Stage',
      text: 'Delivered engagements from Germany (Space Era) to India (CRY, iDC, BuzzHive), hosted Nexus ’25 & Consultrix 2025, and secured national podiums.',
    },
    {
      step: '04',
      label: 'Passing the Torch',
      text: 'Trained the next Executive Board through four structured Executive Training ’26 modules to carry Season 2 forward.',
    },
  ],
};

export const FOUNDING_TEAM: FoundingMember[] = [
  {
    id: 'siddharth-sheelvant',
    name: 'Siddharth Sheelvant',
    season1Role: 'Founding Member & Season 1 President',
    image: '/images/founders/siddharth-sheelvant.png',
  },
  {
    id: 'aditi-singh',
    name: 'Aditi Singh',
    season1Role: 'Founding Member',
    image: '/images/founders/aditi-singh.png',
  },
  {
    id: 'kartik-kumar',
    name: 'Kartik Kumar',
    season1Role: 'Founding Member & Season 1 Vice President',
    image: '/images/founders/kartik-kumar.png',
  },
  {
    id: 'priyanshu-pavan',
    name: 'Priyanshu Pavan',
    season1Role: 'Founding Member',
    image: '/images/founders/priyanshu-pavan.png',
  },
  {
    id: 'shriharsh-singh',
    name: 'Shriharsh Singh',
    season1Role: 'Founding Member',
    image: '/images/founders/shriharsh-singh.png',
  },
  {
    id: 'diksha-bhatia',
    name: 'Diksha Bhatia',
    season1Role: 'Founding Member',
    image: '/images/founders/diksha-bhatia.png',
  },
];

export const PASSING_BATCH_REFLECTIONS: PassingBatchReflection[] = [
  {
    id: 'siddharth-reflection',
    name: 'Siddharth Sheelvant',
    role: 'President (Season 1 · Passing Batch)',
    image: '/images/founders/siddharth-sheelvant.png',
    transformationAnswer:
      'Made me more grounded, gave me confidence, and showed me how large the global 180DC community is—kindling my inner spark to do more personally and through the club.',
    farewellMessage:
      'Now that we have passed the baton to juniors, they are doing wonderful work already. Someday soon, I will proudly raise a glass and toast to the fact that we built this club from the ground up.',
    threeWords: 'Obsession, Kartik, Chaos',
  },
  {
    id: 'kartik-reflection',
    name: 'Kartik Kumar',
    role: 'Vice President (Season 1 · Passing Batch)',
    image: '/images/founders/kartik-kumar.png',
    transformationAnswer:
      'These 12 months taught me how a global organisation works, the importance of documentation and compliance, and how to communicate ideas clearly to clients and teammates. The 180DC Delhi Summit 2025 and GLT guidance were truly humbling.',
    farewellMessage:
      'Always see the bigger picture! You are the future impact leaders. Own your decisions, keep courage and confidence, and carry the legacy forward.',
    threeWords: 'GREEN, Empathy, Challenging',
  },
  {
    id: 'banhisikha-reflection',
    name: 'Banhisikha Nandi',
    role: 'Executive Team Member (Season 1 · Passing Batch)',
    image: '/images/founders/banhisikha-nandi.png',
    transformationAnswer:
      'Being part of the first 180DC batch at our college taught me how to handle responsibility and lead an organisation from the very beginning.',
    farewellMessage: 'Have courage to take the first step forward, the rest will follow.',
    threeWords: 'Transformative, Exhilarating, Unique',
  },
  {
    id: 'sanidhya-reflection',
    name: 'Sanidhya Niranjan',
    role: 'Marketing Director (Season 1 · Passing Batch)',
    image: '/images/founders/sanidhya-niranjan.png',
    transformationAnswer:
      'The club truly reshaped my worldview, gave me a fresh perspective on life, and prepared me for the transition from college to corporate life.',
    farewellMessage:
      "Wishing the upcoming batches the absolute best and can't wait to see the club reach even greater heights in the future.",
    threeWords: 'Onwards and upwards',
  },
];

export const MENTORS: MentorProfile[] = [
  {
    id: 'faris-hasan',
    name: 'Faris Hasan',
    designation: 'APAC Operations Specialist',
    organisation: '180 Degrees Consulting Global',
    image: '/images/mentors/faris-hasan.png',
    relationshipNote: 'Global leadership & APAC branch mentor',
  },
  {
    id: 'abhinav-pratyush',
    name: 'Abhinav Pratyush',
    designation: 'Senior Associate',
    organisation: 'Boston Consulting Group (BCG)',
    image: '/images/mentors/abhinav-pratyush.png',
    relationshipNote: 'Workshop speaker — Introduction to Consulting',
  },
  {
    id: 'harshit-laddha',
    name: 'Harshit Laddha',
    designation: 'Consultant',
    organisation: 'Bain & Company',
    image: '/images/mentors/harshit-laddha.png',
    relationshipNote: 'Workshop speaker — Profitability Frameworks',
  },
  {
    id: 'siddharth-mentor',
    name: 'Siddharth Sheelvant',
    designation: 'Analyst',
    organisation: 'Bain & Company',
    image: '/images/mentors/siddharth-sheelvant.png',
    relationshipNote: 'Founding Member & Season 1 President',
  },
  {
    id: 'kartik-mentor',
    name: 'Kartik Kumar',
    designation: 'Consultant',
    organisation: 'Accenture Strategy & Consulting',
    image: '/images/mentors/kartik-kumar.png',
    relationshipNote: 'Founding Member & Season 1 Vice President',
  },
  {
    id: 'aditi-mentor',
    name: 'Aditi Singh',
    designation: 'Senior Associate',
    organisation: 'Meesho',
    image: '/images/mentors/aditi-singh.png',
    relationshipNote: 'Founding Member',
  },
];
