export const SOCIAL_LINKS = {
  GITHUB: 'https://github.com/keshavmalik0756',
  LINKEDIN: 'https://www.linkedin.com/in/keshav-l756l',
  EMAIL: 'mailto:keshavmalik0756@gmail.com',
} as const;

export const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: SOCIAL_LINKS.GITHUB,
    icon: 'Github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: SOCIAL_LINKS.LINKEDIN,
    icon: 'Linkedin',
  },
  {
    id: 'email',
    label: 'Email',
    href: SOCIAL_LINKS.EMAIL,
    icon: 'Mail',
  },
] as const;
