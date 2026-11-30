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

// TODO: fill in with your own text and résumé.
export const about = {
  role: 'Software Engineer | Embedded Software Engineer',
  location: 'Brazil',
  bio: [
    "Hi, I'm Gabriel. Write a short paragraph here about who you are and what you work on.",
    'Use a second paragraph for what you write about on this blog and why.',
  ],
  experience: [
    {
      title: 'Your current role',
      place: 'Company',
      period: '2024 — Present',
      description: 'One or two lines about what you do there.',
    },
    {
      title: 'Previous role',
      place: 'Company',
      period: '2022 — 2024',
      description: 'One or two lines about what you did there.',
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
    'React',
    'Python',
    'TypeScript',
    'Git',
  ],
}
