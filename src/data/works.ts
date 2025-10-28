import avatar from '../assets/avatar.svg'

export type Work = {
  slug: string
  title: string
  summary: string
  tags: string[]
  year: number
  links?: { github?: string; demo?: string }
  cover: string
  role?: string
  tech?: string[]
  impact?: string
}

export const works: Work[] = [
  {
    slug: 'taskflow',
    title: 'TaskFlow – チームタスク管理',
    summary: 'Vue3 + Supabaseで構築。ロード時間を35%短縮。',
    tags: ['Web', 'Vue', 'Supabase'],
    year: 2024,
    links: { github: '#', demo: '#' },
    cover: avatar,
    role: 'Frontend',
    tech: ['Vue', 'Pinia', 'Tailwind', 'Vite'],
    impact: '月間1,200MAU'
  },
  {
    slug: 'ui-kit',
    title: 'UI Kit – コンポーネントライブラリ',
    summary: 'アクセシブルなUIの社内キット。Storybook採用。',
    tags: ['Library', 'Design'],
    year: 2023,
    links: { github: '#', demo: '#' },
    cover: avatar
  }
]
