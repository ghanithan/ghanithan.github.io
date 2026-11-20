import type { IconName } from '@/components/Icon';

export type Social = { label: string; handle: string; href: string; icon: IconName };

/** Where the Reels and explainers are posted. Used on the landing page and in the footer. */
export const SOCIAL: Social[] = [
  {
    label: 'Instagram',
    handle: '@ghanithan',
    href: 'https://www.instagram.com/ghanithan/',
    icon: 'instagram',
  },
  {
    label: 'Facebook',
    handle: 'Page',
    href: 'https://www.facebook.com/profile.php?id=61596417163726',
    icon: 'facebook',
  },
];
