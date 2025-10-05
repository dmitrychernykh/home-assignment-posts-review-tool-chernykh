import { PostStatus, Platform } from '@posts-review/shared';

export const STATUS_LABELS: Record<PostStatus, string> = {
  [PostStatus.FLAGGED]: 'Flagged',
  [PostStatus.UNDER_REVIEW]: 'Under Review',
  [PostStatus.DISMISSED]: 'Dismissed',
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  [Platform.TWITTER]: 'Twitter',
  [Platform.FACEBOOK]: 'Facebook',
  [Platform.INSTAGRAM]: 'Instagram',
  [Platform.TIKTOK]: 'TikTok',
  [Platform.REDDIT]: 'Reddit',
  [Platform.TELEGRAM]: 'Telegram',
};
