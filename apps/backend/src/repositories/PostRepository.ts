import fs from 'fs';
import path from 'path';

import {
  Platform,
  Post,
  PostsQuery,
  PostsResponse,
  PostStatus,
} from '@posts-review/shared';

import { NotFoundError } from '../errors/AppError';

type FilterCondition = {
  operator: string | undefined;
  value: string;
};

type Filters = Record<string, FilterCondition>;

export class PostRepository {
  private posts: Post[] = [];

  constructor() {
    this.loadPosts();
  }

  private loadPosts(): void {
    try {
      const dataPath = path.join(process.cwd(), 'data/posts.json');
      const data = fs.readFileSync(dataPath, 'utf8');
      this.posts = JSON.parse(data);
    } catch (error) {
      console.error('Error loading posts:', error);
      this.posts = [];
    }
  }

  async findAll(query: PostsQuery): Promise<PostsResponse> {
    if (query.skip === undefined || query.limit === undefined) {
      throw new Error('skip and limit parameters are required');
    }

    const filteredPosts = query.filter
      ? this.applyFilters(this.posts, query.filter)
      : [...this.posts];

    const total = filteredPosts.length;
    const skip = query.skip;
    const limit = query.limit;

    const sortedPosts = query.sort
      ? this.applySorting(filteredPosts, query.sort)
      : filteredPosts;

    const data = sortedPosts.slice(skip, skip + limit);

    return {
      data,
      total,
      limit,
      skip,
    };
  }

  private getPostById(id: number): Post {
    const post = this.posts.find(post => post.id === id);
    if (!post) {
      throw new NotFoundError(`Post with id ${id} not found`);
    }

    return post;
  }

  async updateStatus(id: number, status: PostStatus): Promise<Post> {
    const post = this.getPostById(id);
    post.status = status;
    return post;
  }

  async addTag(id: number, tag: string): Promise<Post> {
    const post = this.getPostById(id);
    if (!post.tags.includes(tag)) {
      post.tags.push(tag);
    }
    return post;
  }

  async removeTag(id: number, tag: string): Promise<Post> {
    const post = this.getPostById(id);
    post.tags = post.tags.filter(t => t !== tag);
    return post;
  }

  async getAllTags(): Promise<string[]> {
    const allTags = this.posts.flatMap(post => post.tags);
    return Array.from(new Set(allTags)).sort();
  }

  private applyFilters(posts: Post[], filterString: string): Post[] {
    const filters = this.parseFilterString(filterString);

    return posts.filter(post => {
      return Object.entries(filters).every(([field, condition]) => {
        return this.matchesFilter(post, field, condition);
      });
    });
  }

  private parseFilterString(filterString: string): Filters {
    const filters: Filters = {};

    // Split by semicolon to get individual filters
    const filterPairs = filterString.split(';');

    for (const filterPair of filterPairs) {
      const [key, value] = filterPair.split(':');
      if (key && value) {
        const field = key.replace(/\[.*\]/, '');
        const operator = key.includes('[') ? key.match(/\[(.*?)\]/)?.[1] : 'eq';
        filters[field] = { operator, value };
      }
    }

    return filters;
  }

  private matchesFilter(
    post: Post,
    field: string,
    condition: FilterCondition
  ): boolean {
    const { operator, value } = condition;
    const postValue = this.getFieldValue(post, field);

    switch (operator) {
      case 'eq':
        return postValue === value;
      case 'neq':
        return postValue !== value;
      case 'in': {
        const tagArray = Array.isArray(value)
          ? value
          : value.split(',').map(t => t.trim());
        return (
          Array.isArray(postValue) &&
          tagArray.some(tag => postValue.includes(tag))
        );
      }
      case 'contains':
        return String(postValue)
          .toLowerCase()
          .includes(String(value).toLowerCase());
      default:
        return true;
    }
  }

  private getFieldValue(
    post: Post,
    field: string
  ): string | string[] | PostStatus | Platform {
    switch (field) {
      case 'status':
        return post.status;
      case 'platform':
        return post.platform;
      case 'tag':
        return post.tags;
      case 'text':
        return post.text;
      case 'createdAt':
        return post.created_at;
      default:
        throw new Error(`Invalid post field: ${field}`);
    }
  }

  private applySorting(posts: Post[], sortString: string): Post[] {
    const isDesc = sortString.startsWith('-');
    const field = isDesc ? sortString.slice(1) : sortString;

    return posts.sort((a, b) => {
      const aValue = this.getFieldValue(a, field);
      const bValue = this.getFieldValue(b, field);

      if (aValue < bValue) return isDesc ? 1 : -1;
      if (aValue > bValue) return isDesc ? -1 : 1;
      return 0;
    });
  }
}
