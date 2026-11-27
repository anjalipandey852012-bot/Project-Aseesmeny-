import Tournament from '../models/Tournament.js';
import TournamentRegistration from '../models/TournamentRegistration.js';
import { createNotification } from '../services/notificationService.js';
import { isValidEmail } from '../utils/validators.js';

export async function registerForTournament(req, res, next) {
  try {
    const tournamentId = req.params.tournamentId || req.params.id;
    const { teamName, captainTag, email, region } = req.body;

    if (!teamName || !captainTag || !email) {
      return res.status(400).json({
        success: false,
        message: 'Team name, captain gamer tag, and email are required.',
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Valid contact email is required.' });
    }

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found.' });
    }

    if (tournament.status !== 'Upcoming') {
      return res.status(400).json({
        success: false,
        message: `Registration is closed because tournament status is ${tournament.status}.`,
      });
    }

    if (new Date() > new Date(tournament.registrationDeadline)) {
      return res.status(400).json({
        success: false,
        message: 'Registration deadline for this tournament has passed.',
      });
    }

    if (tournament.slotsFilled >= tournament.maxPlayers) {
      return res.status(400).json({
        success: false,
        message: 'All tournament roster slots are currently filled.',
      });
    }

    const existing = await TournamentRegistration.findOne({
      tournament: tournament._id,
      user: req.user._id,
    });

    if (existing && existing.status !== 'Cancelled') {
      return res.status(409).json({
        success: false,
        message: 'You are already registered for this tournament.',
      });
    }

    let registration;
    if (existing && existing.status === 'Cancelled') {
      existing.status = 'Registered';
      existing.teamName = teamName.trim();
      existing.captainTag = captainTag.trim();
      existing.email = email.trim().toLowerCase();
      existing.region = region || 'Global / APAC';
      registration = await existing.save();
    } else {
      const code = `ANJ-${Math.floor(100000 + Math.random() * 900000)}`;
      registration = await TournamentRegistration.create({
        tournament: tournament._id,
        user: req.user._id,
        teamName: teamName.trim(),
        captainTag: captainTag.trim(),
        email: email.trim().toLowerCase(),
        region: region || 'Global / APAC',
        registrationCode: code,
      });
    }

    tournament.slotsFilled += 1;
    await tournament.save();

    req.user.recentActivity.unshift({
      action: 'Tournament Registered',
      detail: `Registered ${teamName.trim()} for ${tournament.name}`,
    });
    req.user.recentActivity = req.user.recentActivity.slice(0, 15);
    await req.user.save();

    await createNotification({
      userId: req.user._id,
      title: `Slot Confirmed: ${tournament.name}`,
      message: `Squad "${teamName.trim()}" registered with code ${registration.registrationCode}.`,
      type: 'tournament',
      link: '/dashboard',
    });

    return res.status(201).json({
      success: true,
      message: 'Tournament registration confirmed.',
      registrationId: registration.registrationCode,
      registration,
    });
  } catch (err) {
    return next(err);
  }
}

export async function cancelRegistration(req, res, next) {
  try {
    const registration = await TournamentRegistration.findById(req.params.id).populate('tournament');
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found.' });
    }

    const isOwner = registration.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this registration.' });
    }

    if (registration.status === 'Cancelled') {
      return res.status(400).json({ success: false, message: 'Registration is already cancelled.' });
    }

    registration.status = 'Cancelled';
    await registration.save();

    if (registration.tournament) {
      await Tournament.findByIdAndUpdate(registration.tournament._id, {
        $inc: { slotsFilled: -1 },
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Tournament registration cancelled.',
      registration,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getMyRegistrations(req, res, next) {
  try {
    const registrations = await TournamentRegistration.find({ user: req.user._id })
      .populate('tournament', 'name game banner startDate endDate prizePool status format')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getTournamentRegistrations(req, res, next) {
  try {
    const { tournamentId } = req.params;
    const registrations = await TournamentRegistration.find({
      tournament: tournamentId,
      status: { $ne: 'Cancelled' },
    })
      .populate('user', 'username avatar country')
      .select('teamName captainTag region status registrationCode createdAt user')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    });
  } catch (err) {
    return next(err);
  }
}
