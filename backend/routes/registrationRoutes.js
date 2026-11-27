import express from 'express';
import {
  cancelRegistration,
  getMyRegistrations,
  getTournamentRegistrations,
  registerForTournament,
} from '../controllers/registrationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/my', protect, getMyRegistrations);
router.get('/tournament/:tournamentId', getTournamentRegistrations);
router.post('/:tournamentId', protect, registerForTournament);
router.patch('/:id/cancel', protect, cancelRegistration);
router.delete('/:id', protect, cancelRegistration);

export default router;
