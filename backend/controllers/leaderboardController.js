import Leaderboard from '../models/Leaderboard.js';
import { awardPlayerScore } from '../services/leaderboardService.js';

export async function getLeaderboard(req, res, next) {
  try {
    const period = ['weekly', 'monthly', 'all-time'].includes(req.query.period)
      ? req.query.period
      : 'weekly';
    const search = (req.query.search || '').trim();
    const sortKey = req.query.sort;

    const filter = { period };
    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ username: regex }, { team: regex }, { game: regex }];
    }

    let sortStage = { rank: 1 };
    if (sortKey === 'points') sortStage = { points: -1, wins: -1 };
    if (sortKey === 'wins') sortStage = { wins: -1, points: -1 };

    const rows = await Leaderboard.find(filter).sort(sortStage).limit(100);
    const formatted = rows.map((entry) => {
      const matches = entry.matches || Math.max(entry.wins, 1);
      const winRate = `${((entry.wins / matches) * 100).toFixed(1)}%`;
      return {
        ...entry.toObject(),
        winRate,
      };
    });

    return res.status(200).json({
      success: true,
      period,
      count: formatted.length,
      leaderboard: formatted,
    });
  } catch (err) {
    return next(err);
  }
}

export async function recordMatchScore(req, res, next) {
  try {
    const { userId, username, game, pointsDelta = 100, winsDelta = 1, matchesDelta = 1 } = req.body;
    if (!userId && !username) {
      return res.status(400).json({
        success: false,
        message: 'Provide either userId or username to record score.',
      });
    }

    await awardPlayerScore({
      userId,
      username,
      game,
      pointsDelta: Number(pointsDelta) || 0,
      winsDelta: Number(winsDelta) || 0,
      matchesDelta: Number(matchesDelta) || 1,
    });

    return res.status(200).json({
      success: true,
      message: 'Player score recorded and rankings recalculated.',
    });
  } catch (err) {
    return next(err);
  }
}
