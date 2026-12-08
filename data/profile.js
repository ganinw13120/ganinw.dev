// Single source of truth for everything shown on the site.
// Edit this file to update the resume — no JSX changes needed.

export const profile = {
  name: 'Gan Mongklakorn',
  role: 'Senior Software Engineer',
  tagline: 'Focused on software architecture and the engineering process behind it.',
  summary:
    'Software engineer with over 5 years of experience, specializing in software architecture and ' +
    'software engineering process: designing systems that hold up as they grow, and the practices ' +
    'that let teams build them well.',
  // Words that cycle in the hero headline: "Gan Mongklakorn — engineer for ___"
  heroWords: ['software architecture', 'engineering process', 'systems that scale', 'teams that ship'],
  resumeUrl: 'https://storage.googleapis.com/gan-public/Gan-Resume.pdf',
  blogUrl: 'https://gan-mongklakorn.gitbook.io/notes/',
  github: { label: 'github.com/ganinw13120', url: 'https://github.com/ganinw13120' },
  email: 'gan131201@gmail.com',
  phone: '+66 86 406 2057',
}

export const focusAreas = [
  'Software Architecture',
  'Engineering Process',
  'Back-end Engineering',
  'Data Pipelines',
  'Real-time & Messaging',
  'DevOps & Cloud',
  'Consulting & Delivery',
]

export const languages = ['Go', 'TypeScript', 'JavaScript', 'Python', 'Java', 'PHP', 'SQL', 'C', 'C++']

export const tools = [
  'Node.js',
  'React',
  'Next.js',
  'Laravel',
  'Spring',
  'RabbitMQ',
  'Docker',
  'GCP',
  'AWS',
]

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Wisesight',
    period: 'Oct 2026 — Present',
    points: [
      "Serve as the team's technical lead, setting technical direction: system architecture, core design decisions, and technology selection across the team's scope.",
      "Design and build the product's RAG (retrieval-augmented generation) agent pipeline with the team.",
      'Manage technical debt by identifying bottlenecks, outdated tooling, and architectural gaps, and planning how to pay them down.',
      'Break product requirements down into technical tasks, estimates, and realistic delivery plans.',
      'Facilitate Scrum events and the team process: sprint planning, daily scrums, sprint reviews, and retrospectives, keeping each within its timebox.',
      'Work closely with product managers, designers, QA, and other leads to align technical trade-offs with business goals.',
    ],
  },
  {
    role: 'Consultant Developer',
    company: 'Thoughtworks',
    period: 'Jun 2024 — Sep 2026',
    points: [
      'Partner with enterprise clients to modernize and scale complex, business-critical systems, often involving large legacy codebases and evolving architectures.',
      'Provide technical consultation across product teams, emphasizing long-term software quality, maintainability, and architectural best practices.',
      'Collaborate cross-functionally with product managers, designers, and stakeholders to align technical decisions with business goals.',
      'Deliver high-quality software using Agile practices, including Test-Driven Development, continuous integration, and pair programming.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Wisesight',
    period: 'Jan 2023 — May 2024',
    points: [
      'Designed and implemented data pipelines serving millions of records to downstream applications with a focus on correctness and reliability.',
      'Analyzed data sources and structures to ensure consistency and completeness across pipelines.',
      'Collaborated with teams to understand business requirements and use cases.',
      'Wrote clean, maintainable, and scalable code in Python, TypeScript, and Go.',
    ],
  },
  {
    role: 'Software Engineer, Back-end (Intern)',
    company: 'LINE MAN Wongnai',
    period: 'Jun — Jul 2022',
    points: ['Implemented clean and maintainable back-end services in Go.'],
  },
  {
    role: 'Backend Developer (Part-time)',
    company: 'Tech BaseCamp Co., Ltd.',
    period: 'Dec 2020 — Dec 2022',
    points: [
      'Built web application back-ends using Go and JavaScript.',
      'Designed systems end to end — infrastructure, database, and application architecture — to meet functional and non-functional requirements.',
      'Worked closely with customers, designers, and front-end developers to turn requirements into solutions.',
      'Led a small team of software engineers to deliver quality software.',
    ],
  },
]

export const projects = [
  {
    title: 'Random Name Picker',
    subtitle: 'ผีถ้วยแก้ว',
    tags: ['Web App', 'Game'],
    url: 'https://random.ganinw.dev',
    image: { src: '/random.png', width: 2998, height: 1502 },
    description:
      'A fun, Thai-style take on picking random names — a touch of humor and cultural flair for team activities.',
  },
  {
    title: 'Condoeye',
    subtitle: 'Condominium visualization',
    tags: ['Data Visualization', 'Maps'],
    url: 'https://condoeye.ganinw.dev',
    image: { src: '/condoeye.png', width: 2145, height: 1349 },
    description:
      'Every condominium in Thailand on an interactive map, with a price heatmap, budget filters, and historical price graphs.',
  },
  {
    title: 'Cooking Social',
    subtitle: 'Social media for cooking',
    tags: ['Microservices', 'Social'],
    url: null,
    image: { src: '/social.png', width: 997, height: 791 },
    description:
      'A social platform dedicated to cooking content, built as practice for a microservice architecture.',
  },
  {
    title: 'Scalable Chat',
    subtitle: 'Real-time chat application',
    tags: ['WebSocket', 'Pub/Sub'],
    url: 'https://chat.ganinw.dev',
    image: { src: '/chat.png', width: 1089, height: 634 },
    description:
      'A real-time chat built to scale horizontally, using WebSockets and a pub/sub architecture.',
  },
]

export const awards = [
  { title: 'Botnoi CJE Hackathon', note: '1st place', role: 'Back-end', detail: 'LINE chatbot with 20,000+ friends' },
  { title: "KMUTT's Election", role: 'Back-end', detail: "KMUTT's online election system" },
  { title: 'DEV Disrupt Hackathon by SCB', role: 'Full-stack', detail: 'Mobile app with real-time chat' },
  { title: 'TOKLA 6', role: 'Full-stack', detail: 'Instructional media built with Unity' },
  { title: 'National Software Contest', role: 'Full-stack', detail: 'Project competition' },
  { title: 'Student Art and Craft Competition', role: 'Full-stack', detail: 'Coding and project competition' },
]

export const education = [
  { title: "Bachelor's Degree", detail: 'Computer Engineering, KMUTT' },
  { title: 'High School', detail: 'Satri Angthong School' },
]
