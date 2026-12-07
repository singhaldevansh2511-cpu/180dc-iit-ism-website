/**
 * Centralised site, contact, and recruitment configuration.
 * Future executive teams can update contact links, social URLs,
 * and recruitment cycles here without modifying UI components.
 */

export interface ContactPerson {
  name: string;
  role: string;
  email: string;
  linkedinUrl: string;
}

export const SITE_CONFIG = {
  organisationName: '180 Degrees Consulting',
  chapterName: 'IIT (ISM) Dhanbad',
  fullTitle: '180 Degrees Consulting — IIT (ISM) Dhanbad',
  establishedYear: 2025,
  currentSeasonLabel: 'Season 1 · 2025–2026 Annual Report & 2026 Proposal',
  taglines: {
    primary: 'Navigating Change. Delivering Impact.',
    secondary: 'Driving Impact. Empowering Change. Together.',
    purpose: 'Creating sustainable social impact through strategic consulting.',
    recruitmentHeadline: 'Think Beyond the Classroom. Create Real-World Impact.',
    quote: 'Every senior was once a junior who had someone show them the way.',
  },
  heroSupportingText:
    'Empowering nonprofits, social enterprises and impact-driven organisations through strategic, research-backed consulting.',
  missionStatement:
    'Our mission is to make high-quality consulting accessible and affordable for organisations of all scales, empowering them to overcome critical challenges and maximise impact through research-driven solutions.',
  aboutGlobalSummary:
    "180 Degrees Consulting is the world's largest university-based consultancy, providing high-quality consulting services to nonprofits, social enterprises and impact-driven organisations worldwide.",
  aboutBranchSummary:
    '180DC IIT (ISM) Dhanbad is a student-led consultancy organisation established in 2025. We bridge the gap between academic excellence and professional social impact, bringing together analytically driven, purpose-oriented consultants to create social impact in Jharkhand and beyond.',
  contact: {
    generalEmail: 'iitism@180dc.org',
    linkedinLabel: '180DC IIT Dhanbad',
    linkedinUrl: 'https://www.linkedin.com/company/180-degrees-consulting-iit-ism/posts/?feedView=all',
    location: 'IIT (ISM) Dhanbad, Jharkhand 826004, India',
    directors: [
      {
        name: 'Tanya Singh',
        role: 'Business Development Director',
        email: 'tanyasingh@180dc.org',
        linkedinUrl: 'https://www.linkedin.com/in/tanya-singh-608446320/',
      },
      {
        name: 'Aakarsh Singh',
        role: 'Business Development Director',
        email: 'aakarshsingh@180dc.org',
        linkedinUrl: 'https://www.linkedin.com/in/aakarsh-singh-a23389312/',
      },
    ] as ContactPerson[],
    /**
     * Set to a live Formspree / Web3Forms / custom API endpoint when ready.
     * While null, the Contact form validates inputs and opens a pre-filled
     * mailto draft or lets users copy details rather than faking a backend response.
     */
    formEndpoint: null as string | null,
  },
  recruitment: {
    /**
     * Update cycleStatus, announcementText, and applicationUrl when a new
     * recruitment drive opens on campus. Do not hardcode dates in page components.
     */
    isApplicationOpen: false,
    cycleStatus: 'Recruitment Cycle — Refer to Official Campus Announcements',
    announcementTitle: 'Consultant & Executive Recruitment Updates',
    announcementText:
      'Recruitment timelines, eligibility details, and application forms are announced officially on campus and via our LinkedIn page prior to each cycle. Prospective IIT (ISM) Dhanbad applicants can express interest or reach out to our team directly.',
    applicationUrl: '',
    applicationCtaLabel: 'Check Official LinkedIn for Cycle Updates',
    eligibilityNote:
      'Open to students across disciplines at IIT (ISM) Dhanbad as announced by the Executive Board for each recruitment cycle.',
  },
} as const;
