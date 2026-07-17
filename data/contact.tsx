export interface ContactLink {
  id: 'mail' | 'phone' | 'instagram' | 'linkedin';
  label: string;
  href: string;
}

export const contactLinks: ContactLink[] = [
  {
    id: 'mail',
    label: 'alexandre.joniec@proton.me',
    href: 'mailto:alexandre.joniec@proton.me',
  },
  {
    id: 'phone',
    label: '06 95 28 98 10',
    href: 'tel:+33695289810',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/lepidopterae1201',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/alexandre-joniec',
  },
];
