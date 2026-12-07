export type GalleryCategory =
  | 'All'
  | 'Executive & Team'
  | 'Workshops & Training'
  | 'Case Competitions'
  | 'Global Summits & Culture';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  source: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Executive & Team',
  'Workshops & Training',
  'Case Competitions',
  'Global Summits & Culture',
];

/**
 * Every entry maps to a unique authentic photograph extracted from the
 * 2025–2026 Annual Report and 2026 Proposal—no photo is duplicated.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'iic-chapter',
    src: '/images/gallery/iic-chapter-photo.png',
    title: 'Chapter Contingent at Institute Innovation Hub',
    caption: '180DC IIT (ISM) Dhanbad consultants gathered outside the Institute Innovation Hub.',
    category: 'Executive & Team',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'delhi-summit-backdrop',
    src: '/images/gallery/delhi-summit-backdrop.png',
    title: '180DC Delhi Summit 2025',
    caption: 'Chapter leadership representing IIT (ISM) Dhanbad at the 180DC Delhi Summit 2025.',
    category: 'Global Summits & Culture',
    source: 'Annual Report 2025–2026 (Page 18)',
  },
  {
    id: 'delhi-summit-team',
    src: '/images/gallery/delhi-summit-team.png',
    title: 'Cross-Branch Networking at Delhi Summit',
    caption: 'Connecting with 180DC branch leaders and impact peers across India.',
    category: 'Global Summits & Culture',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'founding-glt-interview',
    src: '/images/gallery/founding-glt-interview.png',
    title: 'Founding Team & GLT Charter Milestone',
    caption: 'Historic Google Meet session with the Global Leadership Team during branch chartering.',
    category: 'Global Summits & Culture',
    source: 'Annual Report 2025–2026 (Page 18)',
  },
  {
    id: 'lecture-hall-session',
    src: '/images/gallery/lecture-hall-session.png',
    title: 'Full-House Campus Session',
    caption: 'Students packed into the lecture hall during Season 1 consulting sessions.',
    category: 'Workshops & Training',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'mission-manifesto',
    src: '/images/gallery/mission-manifesto-slide.png',
    title: 'Empowering Social Impact Leaders',
    caption: '"Our mission is to empower the next generation of social impact leaders."',
    category: 'Workshops & Training',
    source: 'Annual Report 2025–2026 (Page 18)',
  },
  {
    id: 'virtual-mentorship',
    src: '/images/gallery/virtual-mentorship-session.png',
    title: 'Virtual Consulting Mentorship',
    caption: 'Interactive online framework workshop with industry mentors and consultants.',
    category: 'Workshops & Training',
    source: 'Annual Report 2025–2026 (Page 18)',
  },
  {
    id: 'nokia-case-deck',
    src: '/images/gallery/nokia-case-presentation.png',
    title: 'Case Strategy Presentation Review',
    caption: 'Team presenting structured strategic recommendations over a live video deck.',
    category: 'Case Competitions',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'casequesta-celebration',
    src: '/images/gallery/casequesta-celebration.png',
    title: 'CaseQuesta 2026 Podium Celebration',
    caption: '3rd Place finish at BITS Pilani after a 24-hour sprint and 50+ ground surveys.',
    category: 'Case Competitions',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'podium-check',
    src: '/images/gallery/podium-check-presentation.png',
    title: 'National Case Competition Podium',
    caption: 'Celebrating podium success on campus with the winning cheque.',
    category: 'Case Competitions',
    source: 'Annual Report 2025–2026 (Page 18)',
  },
  {
    id: 'chapter-table',
    src: '/images/gallery/chapter-table-session.png',
    title: 'Chapter Strategy Roundtable',
    caption: 'Consultants and directors collaborating over dinner and planning sessions.',
    category: 'Executive & Team',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'team-evening-meetup',
    src: '/images/gallery/team-evening-meetup.png',
    title: 'Season 1 Team Bonding',
    caption: 'The growing IIT (ISM) Dhanbad chapter after an evening review.',
    category: 'Executive & Team',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'carnival-dinner',
    src: '/images/gallery/carnival-dinner.png',
    title: 'Chapter Celebration Evening',
    caption: 'Celebrating project milestones and season highlights together in Dhanbad.',
    category: 'Global Summits & Culture',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'team-cafe',
    src: '/images/gallery/team-cafe-outing.png',
    title: 'Team Conversations Beyond Workstreams',
    caption: 'Executive members unwinding after sprint reviews.',
    category: 'Global Summits & Culture',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'campus-night-prep',
    src: '/images/gallery/campus-night-prep.png',
    title: 'Late-Night Campus Case Prep',
    caption: 'Reviewing notes and iterating case hypotheses under campus streetlights.',
    category: 'Case Competitions',
    source: 'Annual Report 2025–2026 (Page 17)',
  },
  {
    id: 'farewell-hug',
    src: '/images/gallery/farewell-celebration.png',
    title: 'Passing the Baton — Season 1 Farewell',
    caption: 'Founding batch farewell celebration marking the transition to Season 2.',
    category: 'Global Summits & Culture',
    source: 'Annual Report 2025–2026 (Page 18)',
  },
];
