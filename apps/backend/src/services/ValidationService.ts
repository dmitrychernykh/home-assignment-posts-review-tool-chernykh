import { Platform, PostStatus } from '@posts-review/shared';

import { ValidationError } from '../errors/AppError';

export class ValidationService {
  private static isValidPostStatus(status: string): status is PostStatus {
    return Object.values(PostStatus).includes(status as PostStatus);
  }

  private static isValidPlatform(platform: string): platform is Platform {
    return Object.values(Platform).includes(platform as Platform);
  }

  static validateId(id: unknown): number {
    if (
      id === undefined ||
      id === null ||
      id === '' ||
      typeof id !== 'string'
    ) {
      throw new ValidationError('ID parameter is required');
    }

    const parsedId = parseInt(id, 10);
    if (isNaN(parsedId) || parsedId <= 0) {
      throw new ValidationError('ID must be a positive integer');
    }

    return parsedId;
  }

  static validateStatus(status: unknown): PostStatus {
    if (status === undefined || status === null || status === '') {
      throw new ValidationError('Status parameter is required');
    }

    if (typeof status !== 'string') {
      throw new ValidationError('Status must be a string');
    }

    if (!this.isValidPostStatus(status)) {
      throw new ValidationError(
        `Status must be one of: ${Object.values(PostStatus).join(', ')}`
      );
    }

    return status;
  }

  static validatePlatform(platform: unknown): Platform {
    if (platform === undefined || platform === null || platform === '') {
      throw new ValidationError('Platform parameter is required');
    }

    if (typeof platform !== 'string') {
      throw new ValidationError('Platform must be a string');
    }

    if (!this.isValidPlatform(platform)) {
      throw new ValidationError(
        `Platform must be one of: ${Object.values(Platform).join(', ')}`
      );
    }

    return platform;
  }

  static validateTag(tag: unknown): string {
    if (tag === undefined || tag === null || tag === '') {
      throw new ValidationError('Tag parameter is required');
    }

    if (typeof tag !== 'string') {
      throw new ValidationError('Tag must be a string');
    }

    if (tag.trim().length === 0) {
      throw new ValidationError('Tag cannot be empty');
    }

    return tag.trim();
  }

  static validateQueryParams(query: unknown): { skip: number; limit: number } {
    if (
      typeof query !== 'object' ||
      query === null ||
      !('skip' in query && 'limit' in query)
    ) {
      throw new ValidationError(
        'Query parameter with skip and limit is required'
      );
    }

    const { skip, limit } = query;

    if (
      skip === undefined ||
      skip === null ||
      skip === '' ||
      typeof skip !== 'string'
    ) {
      throw new ValidationError('skip parameter is required');
    }

    if (
      limit === undefined ||
      limit === null ||
      limit === '' ||
      typeof limit !== 'string'
    ) {
      throw new ValidationError('limit parameter is required');
    }

    const parsedSkip = parseInt(skip, 10);
    const parsedLimit = parseInt(limit, 10);

    if (isNaN(parsedSkip) || parsedSkip < 0) {
      throw new ValidationError('skip must be a non-negative integer');
    }

    if (isNaN(parsedLimit) || parsedLimit <= 0) {
      throw new ValidationError('limit must be a positive integer');
    }

    return { skip: parsedSkip, limit: parsedLimit };
  }
}
