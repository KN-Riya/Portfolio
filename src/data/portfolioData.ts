export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  grade: string;
  icon: 'school' | 'book' | 'award';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  highlights: string[];
}

export interface SkillItem {
  id: string;
  label: string;
  icon:
    | 'briefcase'
    | 'brain'
    | 'database'
    | 'clipboard'
    | 'article'
    | 'bank'
    | 'forum'
    | 'languages';
}

export interface InterestItem {
  id: string;
  label: string;
  icon: 'chess' | 'flower' | 'eco';
}

export const PORTFOLIO_DATA = {
  name: 'Khayrun Nahar Riya',
  initials: 'KNR',
  tagline:
    'Computer Science and Engineering Graduate | Administrative Operations | Project Coordination | Research Enthusiast',
  heroSummary:
    'Combining a strong foundation in Computer Science and Engineering with practical experience in commercial operations, financial management, project coordination, and machine learning research.',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBkkz8C3ohog915FDDcE30zz3b85CYP2xmUe1KZXyZOqftAOJUNKuWSza_rJWLn0uGr-FSD0P5FN-rwpTO-6QxfmNI1ttaEOG3kBI3FdHr3UNccpttgrp2PcEGbTFQQQeLFxmBRr-BcPakU1ikJtSyaqvW5Ti3Qjdw5bShnrFEpzUOoE5_i5m2wlfgZkmnoJVnYdf9XXeneUrF2_9afKJ5AAxD-xex3en-OHpIckRx5mWW3H6QFze_8wNChQJ3yxY4',
  degreeShort: 'BSc in CSE · North South University',
  cgpaBadge: '3.49 CGPA',
  about: {
    subtitle: 'Technical education paired with operational discipline.',
    lead: 'I am a Computer Science and Engineering graduate with hands-on experience spanning administrative operations, finance management, project coordination, research, and documentation.',
    body: 'Across both commercial management and software project coordination, I have worked closely with business teams, senior managers, clients, and software developers—translating operational goals into structured workflows, reliable reporting, and collaborative execution.',
    highlights: [
      { value: '89.4% Marks', label: 'BSc in CSE, NSU' },
      { value: '2020 Publication', label: 'Journal in World Scientific' },
      { value: 'English & Bengali', label: 'Professional Communication' },
    ],
  },
  education: [
    {
      id: 'bsc',
      period: '2016–2020',
      degree: 'BSc in Computer Science and Engineering',
      institution: 'North South University',
      grade: 'CGPA: 3.49 (89.4% marks)',
      icon: 'school',
    },
    {
      id: 'hsc',
      period: '2012–2014',
      degree: 'Higher Secondary Certificate',
      institution: "Begum Badrunnesa Government Girls' College",
      grade: 'GPA: 4.40',
      icon: 'book',
    },
    {
      id: 'ssc',
      period: '2006–2012',
      degree: 'Secondary School Certificate',
      institution: 'Panch Gaon M L High School',
      grade: 'GPA: 4.94',
      icon: 'award',
    },
  ] as EducationItem[],
  experience: [
    {
      id: 'aungana-trading',
      period: 'January 2024 – July 2026',
      role: 'Assistant Commercial Manager',
      organization: 'Aungana Trading',
      highlights: [
        'Provided administrative and financial management support.',
        'Ensured operational efficiency and profitability.',
        'Coordinated team collaboration.',
        'Supported senior managers with daily tasks and reporting.',
      ],
    },
    {
      id: 'redsoft-limited',
      period: 'June 2021 – November 2021',
      role: 'Intern – Project Coordinator',
      organization: 'Redsoft Limited',
      highlights: [
        'Worked with clients and software developers.',
        'Contributed to the development of a Hospital Management System.',
        'Participated in developing an e-commerce system.',
      ],
    },
  ] as ExperienceItem[],
  research: {
    category: 'Published Research',
    year: '2020',
    title: 'IoT Botnet Detection Using Various One-Class Classifiers',
    venue: 'Journal in World Scientific',
    citation:
      'Khayrun Nahar Riya et al. (2020). "IoT Botnet Detection Using Various One-Class Classifiers." Journal in World Scientific.',
  },
  skills: [
    { id: 'admin', label: 'Administrative Operations', icon: 'briefcase' },
    { id: 'ml', label: 'Machine Learning', icon: 'brain' },
    { id: 'db', label: 'Database Management', icon: 'database' },
    { id: 'coord', label: 'Project Coordination', icon: 'clipboard' },
    { id: 'research', label: 'Research and Documentation', icon: 'article' },
    { id: 'finance', label: 'Finance Management', icon: 'bank' },
    { id: 'comm', label: 'Communication Skills', icon: 'forum' },
    { id: 'lang', label: 'English and Bengali Communication', icon: 'languages' },
  ] as SkillItem[],
  interests: [
    { id: 'chess', label: 'Playing Chess', icon: 'chess' },
    { id: 'gardening', label: 'Gardening', icon: 'flower' },
    { id: 'environment', label: 'Working for a Better Environment', icon: 'eco' },
  ] as InterestItem[],
  contact: {
    availability:
      'Available for opportunities in administrative operations, project coordination, and research collaboration.',
    email: 'knriya00@gmail.com',
    phone: '+8801765049860',
  },
};
