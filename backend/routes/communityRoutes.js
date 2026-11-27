import express from 'express';
import {
  createPost,
  deletePost,
  getPosts,
  reportPost,
  toggleLikePost,
} from '../controllers/communityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getPosts);
router.post('/', protect, createPost);
router.post('/:id/like', protect, toggleLikePost);
router.post('/:id/report', protect, reportPost);
router.delete('/:id', protect, deletePost);

export default router;
