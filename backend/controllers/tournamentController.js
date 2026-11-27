import Tournament from '../models/Tournament.js';
import TournamentRegistration from '../models/TournamentRegistration.js';
import { awardPlayerScore } from '../services/leaderboardService.js';
import { createNotification } from '../services/notificationService.js';
import { isValidObjectId, slugify } from '../utils/validators.js';

function formatTournamentResponse(doc) {
  const obj = doc.toObject();
  return {
    ...obj,
    id: obj._id.toString(),
    slotsTotal: obj.maxPlayers,
    displayDate: new Date(obj.startDate).toLocaleString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    }) + ' UTC',
  };
}

export async function getTournaments(req, res, next) {
  try {
    const { status, featured } = req.query;
    const filter = {};
    if (status && status !== 'All') {
      filter.status = status === 'Live' ? 'Ongoing' : status;
    }
    if (featured === 'true') filter.featured = true;

    const tournaments = await Tournament.find(filter).sort({ featured: -1, startDate: 1 });
    return res.status(200).json({
      success: true,
      count: tournaments.length,
      tournaments: tournaments.map(formatTournamentResponse),
    });
  } catch (err) {
    return next(err);
  }
}

export async function getTournamentById(req, res, next) {
  try {
    const { id } = req.params;
    const tournament = isValidObjectId(id)
      ? await Tournament.findById(id)
      : await Tournament.findOne({ slug: id.toLowerCase() });

    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found.' });
    }
    return res.status(200).json({
      success: true,
      tournament: formatTournamentResponse(tournament),
    });
  } catch (err) {
    return next(err);
  }
}

export async function createTournament(req, res, next) {
  try {
    const {
      name,
      game,
      category,
      description,
      banner,
      startDate,
      endDate,
      registrationDeadline,
      prizePool,
      maxPlayers,
      format,
      region,
      status,
      featured,
      schedule,
    } = req.body;

    if (!name || !game || !startDate || !endDate || !registrationDeadline || !prizePool) {
      return res.status(400).json({
        success: false,
        message: 'Name, game, start date, end date, registration deadline, and prize pool are required.',
      });
    }

    const numericPrize = Number(String(prizePool).replace(/[^0-9.]/g, '')) || 0;
    const slug = `${slugify(name)}-${Date.now().toString(36).slice(-4)}`;

    const tournament = await Tournament.create({
      name: name.trim(),
      slug,
      game: game.trim(),
      category: category || 'Shooting Games',
      description: description || 'Official ANJAVASH competitive tournament.',
      banner: req.file ? `/uploads/${req.file.filename}` : banner || '/images/tournament-banner.jpg',
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      registrationDeadline: new Date(registrationDeadline),
      prizePool: String(prizePool).trim(),
      prizeValue: numericPrize,
      maxPlayers: Number(maxPlayers) || 64,
      format: format || 'Double Elimination',
      region: region || 'Global',
      status: status || 'Upcoming',
      featured: Boolean(featured),
      schedule: Array.isArray(schedule) ? schedule : [],
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Tournament created successfully.',
      tournament: formatTournamentResponse(tournament),
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateTournament(req, res, next) {
  try {
    const { id } = req.params;
    const tournament = await Tournament.findById(id);
    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found.' });
    }

    const fields = [
      'name',
      'game',
      'category',
      'description',
      'banner',
      'startDate',
      'endDate',
      'registrationDeadline',
      'prizePool',
      'maxPlayers',
      'format',
      'region',
      'status',
      'featured',
      'schedule',
    ];
    for (const f of fields) {
      if (req.body[f] !== undefined) {
        tournament[f] = req.body[f];
      }
    }
    if (req.body.prizePool !== undefined) {
      tournament.prizeValue = Number(String(req.body.prizePool).replace(/[^0-9.]/g, '')) || 0;
    }
    if (req.file) {
      tournament.banner = `/uploads/${req.file.filename}`;
    }

    await tournament.save();
    return res.status(200).json({
      success: true,
      message: 'Tournament updated successfully.',
      tournament: formatTournamentResponse(tournament),
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateTournamentResults(req, res, next) {
  try {
    const { id } = req.params;
    const { winners = [], status = 'Completed' } = req.body;

    const tournament = await Tournament.findById(id);
    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found.' });
    }

    if (!Array.isArray(winners) || winners.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Provide at least one winner entry.',
      });
    }

    tournament.winners = winners;
    tournament.status = status;
    await tournament.save();

    // Award points and wins dynamically to winning players
    for (const w of winners) {
      const pointsBonus = w.rank === 1 ? 1000 : w.rank === 2 ? 600 : 350;
      const winsBonus = w.rank === 1 ? 5 : 2;
      await awardPlayerScore({
        userId: w.user || null,
        username: w.username,
        game: tournament.game,
        pointsDelta: pointsBonus,
        winsDelta: winsBonus,
        matchesDelta: 4,
      });

      if (w.user) {
        await createNotification({
          userId: w.user,
          title: `Tournament Result: #${w.rank} in ${tournament.name}`,
          message: `Awarded ${pointsBonus} leaderboard points${w.prize ? ` and ${w.prize} prize share` : ''}.`,
          type: 'tournament',
          link: '/leaderboard',
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Tournament results recorded and leaderboard rankings updated.',
      tournament: formatTournamentResponse(tournament),
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteTournament(req, res, next) {
  try {
    const tournament = await Tournament.findByIdAndDelete(req.params.id);
    if (!tournament) {
      return res.status(404).json({ success: false, message: 'Tournament not found.' });
    }
    await TournamentRegistration.deleteMany({ tournament: tournament._id });
    return res.status(200).json({
      success: true,
      message: 'Tournament and associated registrations deleted.',
    });
  } catch (err) {
    return next(err);
  }
}
