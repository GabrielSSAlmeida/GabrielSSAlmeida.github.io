// Everything personal about the site lives here: edit this file, not the components.

export const site = {
  name: 'Gabriel Almeida',
  tagline: 'R&D Intern @Toradex | Computer Science Student @USP',
  githubUser: 'GabrielSSAlmeida',
  linkedin: 'https://www.linkedin.com/in/gabriel-almeida-3873a9243/',
  email: '', // optional; leave empty to hide
  // GoatCounter endpoint for visitor stats (https://galmeida02.goatcounter.com). Leave empty to disable.
  goatcounter: 'https://galmeida02.goatcounter.com/count',
}

export const githubUrl = `https://github.com/${site.githubUser}`
// GitHub serves the current profile picture at this URL, so the About page always shows the latest one.
export const avatarUrl = `https://github.com/${site.githubUser}.png?size=400`

export interface TimelineItem {
  title: string
  place: string
  period: string
  description?: string
}

export const about = {
  role: 'Software Engineer | Embedded Software Engineer',
  location: 'Brazil',
  bio: [
    "Hi everyone, I'm Gabriel. As a student looking to change my career path, I'm eager to learn more about \
    Embedded Systems and Linux Kernel development.",

    'This blog is intended to share my learning journey, showcase my projects, and document my questions and \
    discoveries. I hope it can be useful to someone else :)',
  ],
  experience: [
    {
      title: 'R&D Intern Torizon',
      place: 'Toradex',
      period: '2026 - Present',
      description: 'Automating tests for the Torizon Ecosystem, maintaining hardware test infrastructure, and developing \
      a test framework built on top of Labgrid.',
    },
    {
      title: 'Web Full stack developer Intern',
      place: 'SCData',
      period: '2024 - 2026',
      description: 'Web application development, CI/CD management, and direct client communication.',
    },
  ] satisfies TimelineItem[],
  education: [
    {
      title: "Bachelor's degree in Computer Science",
      place: 'University of São Paulo (ICMC)',
      period: '2022 — 2027',
    },
    {
      title: 'Associate of Information Technology',
      place: 'ETEC Uirapuru',
      period: '2018 — 2021',
    },
  ] satisfies TimelineItem[],
  skills: [
    'C',
    'C++',
    'Linux',
    'Linux Kernel',
    'Yocto',
    'U-boot',
    'Git',
    'React',
    'React Native',
    'Python',
    'TypeScript',
    'Django',
    'PostgreSQL',
    'Jenkins',
    'Docker',
    'Labgrid',
    'Java',
    'NodeJS',
  ],
}
