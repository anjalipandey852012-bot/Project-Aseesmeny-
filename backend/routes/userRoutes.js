import express from 'express';
import {
  getActivity,
  getDashboard,
  getProfile,
  updateProfile,
  uploadAvatar,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/dashboard', getDashboard);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/avatar', uploadImage.single('avatar'), uploadAvatar);
router.get('/activity', getActivity);

export default router;
