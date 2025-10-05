import { PostsQuery } from '@posts-review/shared';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import { DEFAULT_PAGE_SIZE, DEFAULT_PAGE } from '../constants/pagination';

export interface FilterState {
  status?: string | null;
  platform?: string | null;
  tag?: string | null;
  search?: string | null;
  page: number;
  size: number;
  sort?: string | null;
}

export function usePostsFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo((): FilterState => {
    const pageParam = searchParams.get('page');
    const sizeParam = searchParams.get('size');

    return {
      page: pageParam ? parseInt(pageParam) : DEFAULT_PAGE,
      size: sizeParam ? parseInt(sizeParam) : DEFAULT_PAGE_SIZE,
      status: searchParams.get('status'),
      platform: searchParams.get('platform'),
      tag: searchParams.get('tag'),
      search: searchParams.get('search'),
      sort: searchParams.get('sort'),
    };
  }, [searchParams]);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(newFilters).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value.toString());
      }
    });

    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const toApiQuery = (): PostsQuery => {
    const apiFilters: string[] = [];

    if (filters.status) {
      if (filters.status.startsWith('not:')) {
        apiFilters.push(`status[neq]:${filters.status.replace('not:', '')}`);
      } else {
        apiFilters.push(`status[eq]:${filters.status}`);
      }
    }

    if (filters.platform) {
      if (filters.platform.startsWith('not:')) {
        apiFilters.push(
          `platform[neq]:${filters.platform.replace('not:', '')}`
        );
      } else {
        apiFilters.push(`platform[eq]:${filters.platform}`);
      }
    }

    if (filters.tag) {
      const tags = filters.tag
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);
      if (tags.length > 0) {
        apiFilters.push(`tag[in]:${tags.join(',')}`);
      }
    }

    if (filters.search) {
      apiFilters.push(`text[contains]:${filters.search}`);
    }

    const query: PostsQuery = {
      limit: filters.size,
      skip: (filters.page - 1) * filters.size,
    };

    if (apiFilters.length > 0) {
      query.filter = apiFilters.join(';');
    }

    if (filters.sort) {
      query.sort = filters.sort;
    }

    return query;
  };

  return {
    filters,
    updateFilters,
    clearFilters,
    toApiQuery,
  };
}
