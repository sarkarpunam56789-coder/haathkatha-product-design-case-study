export const LIVE_URL = 'https://hathakatha.vercel.app/'
export const GITHUB_URL = 'https://github.com/sarkarpunam56789-coder/HathaKatha'
export const PORTFOLIO_URL = 'https://punam-portfolio-nextjs.vercel.app/'
export const STAGES = ['Empathize', 'Define', 'Ideate', 'Prototype', 'Test'] as const
export type Stage = (typeof STAGES)[number]
export const SECTIONS = [
  { id: 'overview', n: '01', title: 'Project overview' }, { id: 'problem', n: '02', title: 'The problem' },
  { id: 'research', n: '03', title: 'Research and discovery' }, { id: 'competitors', n: '04', title: 'Competitors and insights' },
  { id: 'strategy', n: '05', title: 'User needs and strategy' }, { id: 'flows', n: '06', title: 'Architecture and flows' },
  { id: 'design', n: '07', title: 'Design exploration and system' }, { id: 'solution', n: '08', title: 'The final solution' },
  { id: 'responsive', n: '09', title: 'Responsive experience and validation' }, { id: 'learnings', n: '10', title: 'Learnings and next steps' },
]
