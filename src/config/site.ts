// SPDX-License-Identifier: GPL-3.0-or-later
import type { IconName } from '@/lib/icons';
import { N_ } from '@/i18n/translate';

export const SITE_NAME = N_('Sina Aghighi');
export const TAGLINE = N_('One step past possible');
export const LOCATION = N_('Paris, France');
export const EMAIL = 'contact@sinaaghighi.com';
export const SOURCE_URL = 'https://github.com/sinaaghighi/personal-website';

export const NAVIGATION = [
  { path: '/about', label: N_('About') },
  { path: '/experience', label: N_('Experience') },
  { path: '/projects', label: N_('Projects') },
  { path: '/services', label: N_('Services') },
  { path: '/blog', label: N_('Blog') },
  { path: '/contact', label: N_('Contact') },
] as const;

export const SOCIAL_LINKS: { name: string; handle: string; url: string; icon: IconName }[] = [
  { name: 'GitHub', handle: '@sinaaghighi', url: 'https://github.com/sinaaghighi', icon: 'github' },
  { name: 'GitLab', handle: '@sinaaghighi', url: 'https://gitlab.com/sinaaghighi', icon: 'gitlab' },
  {
    name: 'LinkedIn',
    handle: '/in/sinaaghighi',
    url: 'https://www.linkedin.com/in/sinaaghighi',
    icon: 'linkedin',
  },
  { name: 'X', handle: '@sinaaghighi', url: 'https://x.com/sinaaghighi', icon: 'x' },
  { name: 'Telegram', handle: '@sinaaghighi', url: 'https://t.me/sinaaghighi', icon: 'telegram' },
  {
    name: 'Instagram',
    handle: '@sinaghighi',
    url: 'https://www.instagram.com/sinaghighi',
    icon: 'instagram',
  },
];

const LINUX_TEXT = N_(
  'I set up Linux servers and keep them secure and up to date, so your site and services stay online.',
);

export const FOCUS_AREAS: { label: string; text: string; icon: IconName }[] = [
  {
    label: N_('Content Management Systems'),
    text: N_(
      'I build websites, shops and online magazines that are easy to run. You update the content yourself, without touching code.',
    ),
    icon: 'browser',
  },
  {
    label: N_('Linux System Administration'),
    text: LINUX_TEXT,
    icon: 'terminal',
  },
  {
    label: N_('Front-end Development'),
    text: N_(
      'I turn designs into fast, readable interfaces that work for everyone, on phones and on desktops.',
    ),
    icon: 'code',
  },
];

export const SERVICES: { id: string; label: string; text: string; icon: IconName }[] = [
  {
    id: 'consulting',
    label: N_('Consulting'),
    text: N_(
      'Before you spend money on a website or a server, I help you make the right decision: which tool suits you, what you do not need and where to start.',
    ),
    icon: 'message',
  },
  { id: 'linux', label: N_('Linux System Administration'), text: LINUX_TEXT, icon: 'terminal' },
  {
    id: 'programming',
    label: N_('Programming'),
    text: N_(
      'I build your website, shop or online magazine, or make your current site faster, safer and simpler.',
    ),
    icon: 'code',
  },
  {
    id: 'tutoring',
    label: N_('Private Tutoring'),
    text: N_(
      'I teach Linux and web design one to one, starting from your own level. Lessons take place online, and in Paris also in person.',
    ),
    icon: 'school',
  },
];

export const CERTIFICATES = [
  'HTML5 Application Development Fundamentals',
  'Ubuntu Operating System (Advanced)',
];

export const BLOG_CATEGORIES = {
  tech: { label: N_('Technology'), icon: 'cpu' },
  politics: { label: N_('Politics & Society'), icon: 'speakerphone' },
  notes: { label: N_('Notes'), icon: 'notes' },
} as const satisfies Record<string, { label: string; icon: IconName }>;

export type BlogCategory = keyof typeof BLOG_CATEGORIES;
