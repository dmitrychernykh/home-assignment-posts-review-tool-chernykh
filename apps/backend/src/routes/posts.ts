import { Router } from 'express';

import { PostController } from '../controllers/PostController';

const router = Router();
const postController = new PostController();

router.get('/posts', (req, res) => postController.getPosts(req, res));
router.get('/tags', (req, res) => postController.getAllTags(req, res));
router.patch('/posts/:id/status', (req, res) =>
  postController.updatePostStatus(req, res)
);
router.post('/posts/:id/tags', (req, res) => postController.addTag(req, res));
router.delete('/posts/:id/tags/:tag', (req, res) =>
  postController.removeTag(req, res)
);

export default router;
