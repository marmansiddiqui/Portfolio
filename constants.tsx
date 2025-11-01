import React from 'react';
// FIX: Import BlogPost and Testimonial types.
import type { Project, SkillCategory, Experience, Education, BlogPost } from './types';
import { 
    FigmaIcon, 
    TailwindIcon,
    CodeIcon, 
    WordPressIcon, 
    SeoIcon, 
    AiIcon, 
    BrandingIcon, 
    MarketingIcon,
    TypescriptIcon,
    MachineLearningIcon,
    AWSIcon
} from './components/icons/SkillIcons';

export const PROJECTS: Project[] = [
  {
    title: 'Scholar AI',
    description: 'An AI-based learning assistant to help students with research, summarization, and study planning.',
    tags: ['AI', 'React', 'Node.js', 'Firebase'],
    imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600',
    link: '#',
  },
  {
    title: 'Inventive Dashboard',
    description: 'An interactive admin dashboard with complex data visualizations for business analytics.',
    tags: ['Data Viz', 'Chart.js', 'Tailwind CSS', 'Next.js'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600',
    link: '#',
  },
  {
    title: 'MS2 Prompts App',
    description: 'A creative tool for generating AI art and text prompts, with a community-driven library.',
    tags: ['AI', 'Prompt Engineering', 'SaaS'],
    imageUrl: 'https://images.unsplash.com/photo-1664447994230-a8071e707152?q=80&w=600&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Spotify Chatbots App',
    description: 'A music discovery chatbot app inspired by Spotify, allowing users to find new music through conversation.',
    tags: ['Chatbot', 'Spotify API', 'React Native'],
    imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600',
    link: '#',
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Digital Marketing',
    skills: [
      { name: 'Meta (FB/IG) Ads', icon: <MarketingIcon /> },
      { name: 'Google Ads', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg> },
      { name: 'Social Media', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path d="M19 8h-2v3h-3v2h3v3h2v-3h3v-2h-3zM9 17v-5.5c0-.8.7-1.5 1.5-1.5H12V8h-1.5C8.4 8 7 9.4 7 11.5V17H2v-7c0-2.8 2.2-5 5-5s5 2.2 5 5v7H9z"/></svg> },
      { name: 'Email Marketing', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg> },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML, CSS, JS', icon: <CodeIcon /> },
      { name: 'TypeScript', icon: <TypescriptIcon /> },
      { name: 'WordPress', icon: <WordPressIcon /> },
      { name: 'Responsive Design', icon: <TailwindIcon /> },
      { name: 'SEO', icon: <SeoIcon /> },
      { name: 'SaaS Development', icon: <AWSIcon /> },
      { name: 'Software on Demand', icon: <CodeIcon /> },
    ],
  },
  {
    title: 'AI & Other Skills',
    skills: [
      { name: 'Prompt Engineering', icon: <AiIcon /> },
      { name: 'Machine Learning', icon: <MachineLearningIcon /> },
      { name: 'AI-Powered Apps', icon: <AiIcon /> },
      { name: 'Dashboard Design', icon: <FigmaIcon /> },
      { name: 'Vibe Coding', icon: <CodeIcon /> },
      { name: 'Branding Strategy', icon: <BrandingIcon /> },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Digital Marketer',
    company: 'Seeking Opportunities',
    description: 'As a certified digital marketer, I am new to this field and am actively looking for work to gain experience and contribute to impactful campaigns.'
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    description: 'Designed and developed responsive websites for small businesses. Implemented on-page SEO best practices to improve search rankings and provided ongoing website maintenance.'
  },
];

export const EDUCATIONS: Education[] = [
  {
    degree: 'Digital Marketing Certificate',
    institution: 'AppTag',
    description: 'Completed a comprehensive certification program covering SEO, SEM, social media marketing, and content strategy.'
  },
];

// FIX: Add BLOG_POSTS constant for the Blog component.
export const BLOG_POSTS: BlogPost[] = [
  {
    title: '10 Tips for Effective Digital Marketing in 2024',
    excerpt: 'Stay ahead of the curve with these essential strategies for maximizing your online reach and engagement.',
    imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=600&auto=format&fit=crop',
    link: '#',
    date: 'July 15, 2024',
  },
  {
    title: 'Why Every Business Needs a Professional WordPress Website',
    excerpt: 'Discover the benefits of using WordPress, from SEO advantages to unparalleled customization options.',
    imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=600&auto=format&fit=crop',
    link: '#',
    date: 'June 28, 2024',
  },
  {
    title: 'The Rise of AI: How Prompt Engineering is Shaping the Future',
    excerpt: 'An inside look at the art and science of prompt engineering and its impact on creative and technical fields.',
    imageUrl: 'https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=600&auto=format&fit=crop',
    link: '#',
    date: 'May 10, 2024',
  },
];
