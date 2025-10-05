import {
  PostsQuery,
  PostsResponse,
  Post,
  PostStatus,
} from '@posts-review/shared';

const API_BASE = '/api/posts';

export class PostsApiService {
  static async getPosts(query: PostsQuery): Promise<PostsResponse> {
    const params = new URLSearchParams();

    params.append('limit', query.limit.toString());
    params.append('skip', query.skip.toString());

    if (query.sort) params.append('sort', query.sort);
    if (query.filter) params.append('filter', query.filter);

    const response = await fetch(`${API_BASE}?${params.toString()}`);
    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }
    return response.json();
  }

  static async updatePostStatus(id: number, status: PostStatus): Promise<Post> {
    const response = await fetch(`${API_BASE}/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      throw new Error('Failed to update post status');
    }
    return response.json();
  }

  static async addTag(id: number, tag: string): Promise<Post> {
    const response = await fetch(`${API_BASE}/${id}/tags`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ tag }),
    });

    if (!response.ok) {
      throw new Error('Failed to add tag');
    }
    return response.json();
  }

  static async removeTag(id: number, tag: string): Promise<Post> {
    const response = await fetch(
      `${API_BASE}/${id}/tags/${encodeURIComponent(tag)}`,
      {
        method: 'DELETE',
      }
    );

    if (!response.ok) {
      throw new Error('Failed to remove tag');
    }
    return response.json();
  }

  static async getAllTags(): Promise<string[]> {
    const response = await fetch('/api/tags');
    if (!response.ok) {
      throw new Error('Failed to fetch tags');
    }
    return response.json();
  }
}
