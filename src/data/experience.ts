export interface Role {
  title: string
  duration: string
  current?: boolean
  summary: string
}

export interface ExperienceEntry {
  company: string
  location: string
  roles: Role[]
  responsibilities: string[]
  achievements: string[]
  stack: string[]
}

export const experience: ExperienceEntry[] = [
  {
    company: 'BNP Paribas',
    location: 'Mumbai, India',
    roles: [
      {
        title: 'Software Developer',
        duration: 'August 2025 – Present',
        current: true,
        summary:
          'Working as a Full Stack Developer on MyCreditApp, a specialized application for corporate credit requests and complete credit lifecycle management.',
      },
      {
        title: 'Software Engineer Intern',
        duration: 'February 2025 – August 2025',
        summary:
          'Contributed to full-stack development on MyCreditApp, building features across backend and frontend while learning enterprise engineering practices.',
      },
    ],
    responsibilities: [
      'Developing frontend and backend features using Java, Spring Boot, Angular, TypeScript, and Oracle SQL.',
      'Working with microservices architecture.',
      'Following Agile methodology throughout the development lifecycle.',
      'Collaborating with Business Analysts and Product Owners to understand requirements and upcoming features.',
      'Participating in technical estimations, implementation planning, and solution design.',
      'Working with international team members, including colleagues based in Paris.',
      'Participating in Business As Usual (BAU) activities.',
      'Debugging, maintaining, and improving existing application functionality.',
      'Supporting testing and deployment activities.',
      'Helping incoming interns with technical guidance and mentorship.',
    ],
    achievements: [
      'Developed multiple features across the application.',
      'Took ownership of full-stack feature development, from backend implementation to frontend integration.',
      'Conducted health checks after deployment.',
      'Identified and troubleshot technical issues.',
      'Collaborated with the DevOps team to investigate and resolve reported issues.',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Angular',
      'TypeScript',
      'Oracle SQL',
      'Microservices',
      'Agile',
    ],
  },
]
