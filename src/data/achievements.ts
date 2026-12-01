export type AchievementMotif =
  | 'hackathon-grid'
  | 'ai-nodes'
  | 'event-arcs'
  | 'motion-waves';

export interface AchievementEntry {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  motif: AchievementMotif;
  surfaceClass: string;
  accentGradient: string;
}

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'tech-x-hackathon',
    number: '01',
    title: 'TECH X HACKATHON',
    category: 'TECHNICAL PARTICIPATION',
    description:
      'Participated in Tech X, exploring ideas, collaborating with others and working on technology-driven problem solving.',
    motif: 'hackathon-grid',
    surfaceClass: 'bg-[#111111] border-[#F5F3EF]/12',
    accentGradient: 'none',
  },
  {
    id: 'razorpay-ai-buildathon',
    number: '02',
    title: 'RAZORPAY AI BUILDATHON',
    category: 'AI & INNOVATION',
    description:
      'Participated in the Razorpay AI Buildathon, working on an AI-powered settlement reconciliation solution.',
    motif: 'ai-nodes',
    surfaceClass: 'bg-[#111111] border-[#F5F3EF]/12',
    accentGradient: 'none',
  },
  {
    id: 'student-welfare-office',
    number: '03',
    title: 'STUDENT WELFARE OFFICE',
    category: 'EVENT COORDINATION',
    description:
      'Contributed as an event coordinator, supporting the planning and coordination of university activities.',
    motif: 'event-arcs',
    surfaceClass: 'bg-[#111111] border-[#F5F3EF]/12',
    accentGradient: 'none',
  },
  {
    id: 'university-sports-culture',
    number: '04',
    title: 'UNIVERSITY SPORTS & CULTURE',
    category: 'EXTRACURRICULAR ACTIVITIES',
    description:
      'Actively involved in the university cricket team and dance team, balancing teamwork, creativity and extracurricular participation.',
    motif: 'motion-waves',
    surfaceClass: 'bg-[#111111] border-[#F5F3EF]/12',
    accentGradient: 'none',
  },
];
