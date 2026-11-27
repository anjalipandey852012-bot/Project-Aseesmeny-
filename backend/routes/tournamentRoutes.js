import express from 'express';
import {
  createTournament,
  deleteTournament,
  getTournamentById,
  getTournaments,
  updateTournament,
  updateTournamentResults,
} from '../controllers/tournamentController.js';
import {
  getTournamentRegistrations,
  registerForTournament,
} from '../controllers/registrationController.js';
import { authorizeRoles, protect } from '../middleware/authMiddleware.js';
import { uploadImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getTournaments);
router.get('/:id', getTournamentById);
router.get('/:tournamentId/registrations', getTournamentRegistrations);
router.post('/:id/register', protect, registerForTournament);

router.post(
  '/',
  protect,
  authorizeRoles('admin'),
  uploadImage.single('banner'),
  createTournament
);
router.put(
  '/:id',
  protect,
  authorizeRoles('admin'),
  uploadImage.single('banner'),
  updateTournament
);
router.put('/:id/results', protect, authorizeRoles('admin'), updateTournamentResults);
router.delete('/:id', protect, authorizeRoles('admin'), deleteTournament);

export default router;
