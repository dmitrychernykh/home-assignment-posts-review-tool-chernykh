export interface Post {
  id: number;
  platform: string;
  text: string;
  status: PostStatus;
  tags: string[];
  created_at: string;
}

export enum PostStatus {
  FLAGGED = 'FLAGGED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  DISMISSED = 'DISMISSED',
}

export enum Platform {
  TWITTER = 'twitter',
  FACEBOOK = 'facebook',
  INSTAGRAM = 'instagram',
  TIKTOK = 'tiktok',
  REDDIT = 'reddit',
  TELEGRAM = 'telegram',
}

export interface PostFilters {
  status?: string;
  platform?: string;
  tag?: string;
  search?: string;
}

export interface PostSort {
  field: string;
  order: 'asc' | 'desc';
}

export interface PostsQuery {
  limit: number;
  skip: number;
  sort?: string;
  filter?: string;
}

export interface PostsResponse {
  data: Post[];
  total: number;
  limit: number;
  skip: number;
}

export interface UpdatePostStatusRequest {
  status: PostStatus;
}

export interface AddTagRequest {
  tag: string;
}
