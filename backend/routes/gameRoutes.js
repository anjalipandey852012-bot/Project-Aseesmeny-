import express from 'express';
import {
  createGame,
  deleteGame,
  getGameById,
  getGames,
  updateGame,
} from '../controllers/gameController.js';
import { authorizeRoles, protect } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getGames);
router.get('/:id', getGameById);

router.post('/', protect, authorizeRoles('admin'), uploadImage.single('image'), createGame);
router.put('/:id', protect, authorizeRoles('admin'), uploadImage.single('image'), updateGame);
router.delete('/:id', protect, authorizeRoles('admin'), deleteGame);

export default router;
