export type PortfolioCategory = 'Website Bisnis' | 'Web App' | 'Tugas Web';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string;
  techStack: string[];
  demoUrl?: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'meal-tracker',
    title: 'Meal Tracker',
    category: 'Web App',
    description:
      'Aplikasi web responsif untuk mencatat dan memantau asupan harian dengan antarmuka bersih yang nyaman dipakai langsung dari HP maupun desktop.',
    image: '/images/portfolio-1.png',
    techStack: ['React', 'Tailwind CSS', 'Vercel'],
    demoUrl: 'https://meal-tracker-omega-murex.vercel.app/',
  },
];
