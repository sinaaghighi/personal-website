// SPDX-License-Identifier: GPL-3.0-or-later
import type { IconName } from '@/lib/icons';
import { N_ } from '@/i18n/translate';

export const SITE_NAME = N_('Sina Aghighi');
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

export const FOOTER_LINKS = [
  { path: '/docs/privacy', label: N_('Privacy Policy') },
  { path: '/docs/legal', label: N_('Legal Notice') },
  { path: '/docs/licenses', label: N_('Licenses') },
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

export const FOCUS_AREAS: { label: string; icon: IconName }[] = [
  { label: N_('Content Management Systems'), icon: 'article' },
  { label: N_('Linux System Administration'), icon: 'server' },
  { label: N_('Front-end Development'), icon: 'code' },
];

export const SERVICES: { id: string; label: string; icon: IconName }[] = [
  { id: 'consulting', label: N_('Technical Consulting'), icon: 'message' },
  { id: 'linux', label: N_('Linux System Administration'), icon: 'server' },
  { id: 'web', label: N_('Web Development'), icon: 'code' },
  { id: 'lessons', label: N_('One-to-One Lessons'), icon: 'teach' },
];

export const BLOG_CATEGORIES = {
  tech: N_('Technology'),
  politics: N_('Politics & Society'),
  notes: N_('Notes'),
} as const;

export type BlogCategory = keyof typeof BLOG_CATEGORIES;
