import { PostsQuery } from '@posts-review/shared';
import { Request, Response } from 'express';

import { AppError } from '../errors/AppError';
import { PostRepository } from '../repositories/PostRepository';
import { ValidationService } from '../services/ValidationService';

export class PostController {
  private postRepository: PostRepository;

  constructor() {
    this.postRepository = new PostRepository();
  }

  async getPosts(req: Request, res: Response): Promise<void> {
    try {
      const { skip, limit } = ValidationService.validateQueryParams(req.query);

      const query: PostsQuery = {
        skip,
        limit,
        sort: req.query.sort as string,
        filter: req.query.filter as string,
      };

      const result = await this.postRepository.findAll(query);
      res.json(result);
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async updatePostStatus(req: Request, res: Response): Promise<void> {
    try {
      const id = ValidationService.validateId(req.params.id);
      const status = ValidationService.validateStatus(req.body.status);

      const post = await this.postRepository.updateStatus(id, status);
      res.json(post);
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async addTag(req: Request, res: Response): Promise<void> {
    try {
      const id = ValidationService.validateId(req.params.id);
      const tag = ValidationService.validateTag(req.body.tag);

      const post = await this.postRepository.addTag(id, tag);
      res.json(post);
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async removeTag(req: Request, res: Response): Promise<void> {
    try {
      const id = ValidationService.validateId(req.params.id);
      const tag = ValidationService.validateTag(req.params.tag);

      const post = await this.postRepository.removeTag(id, tag);
      res.json(post);
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async getAllTags(req: Request, res: Response): Promise<void> {
    try {
      const tags = await this.postRepository.getAllTags();
      res.json(tags);
    } catch (error) {
      this.handleError(error, res);
    }
  }

  private handleError(error: unknown, res: Response): void {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        error: error.message,
        statusCode: error.statusCode,
      });
    } else {
      console.error('Unexpected error:', error);
      res.status(500).json({
        error: 'Internal server error',
        statusCode: 500,
      });
    }
  }
}
