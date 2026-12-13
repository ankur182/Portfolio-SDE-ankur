export interface Project {
  id: string
  name: string
  category: string
  description: string
  contribution: string[]
  stack: string[]
  featured?: boolean
}

/**
 * Add new projects by pushing objects into this array.
 * They will automatically render in the Projects section.
 */
export const projects: Project[] = [
  {
    id: 'mycreditapp',
    name: 'MyCreditApp',
    category: 'Enterprise Application',
    description:
      'MyCreditApp is a web-based application used at BNP Paribas for corporate credit requests and credit lifecycle management.',
    contribution: [
      'Full-stack feature development, from backend implementation to frontend integration.',
      'Building and maintaining features with Java, Spring Boot, Angular, and TypeScript.',
      'Debugging and improving existing application functionality.',
      'Collaborating with cross-functional teams to deliver new features.',
      'Supporting testing, deployment, and post-deployment health checks.',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Angular',
      'TypeScript',
      'HTML',
      'CSS',
      'Oracle SQL',
    ],
    featured: true,
  },
]
