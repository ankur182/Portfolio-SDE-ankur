export interface SkillCategory {
  id: string
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'Microservices',
      'SQL',
      'Backend Architecture',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Responsive Web Development',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: ['Oracle SQL', 'SQL'],
  },
  {
    id: 'engineering',
    title: 'Engineering & Development',
    skills: [
      'Full Stack Development',
      'Web Application Development',
      'Debugging',
      'API Integration',
      'Agile Methodologies',
      'Software Development Lifecycle',
      'Application Maintenance',
    ],
  },
]
