import express from 'express';
import { getLeaderboard, recordMatchScore } from '../controllers/leaderboardController.js';
import { authorizeRoles, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getLeaderboard);
router.post('/score', protect, authorizeRoles('admin'), recordMatchScore);

export default router;
