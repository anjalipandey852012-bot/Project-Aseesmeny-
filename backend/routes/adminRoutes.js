import express from 'express';
import {
  clearPostFlag,
  deleteCommunityPostAdmin,
  getAdminStats,
  getAllRegistrations,
  getAllUsers,
  getModeratedPosts,
  toggleBlockUser,
} from '../controllers/adminController.js';
import { authorizeRoles, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, authorizeRoles('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.patch('/users/:id/block', toggleBlockUser);
router.get('/registrations', getAllRegistrations);
router.get('/posts', getModeratedPosts);
router.patch('/posts/:id/clear-flag', clearPostFlag);
router.delete('/posts/:id', deleteCommunityPostAdmin);

export default router;
