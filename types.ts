// FIX: Import React to use the React.ReactNode type.
import React from 'react';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
}

export interface Skill {
  name: string;
  icon: React.ReactNode;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  role: string;
  company: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  description: string;
}

// FIX: Add BlogPost interface for the Blog component.
export interface BlogPost {
  title: string;
  excerpt: string;
  imageUrl: string;
  link: string;
  date: string;
}
