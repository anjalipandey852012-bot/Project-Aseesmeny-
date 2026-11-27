import Leaderboard from '../models/Leaderboard.js';
import User from '../models/User.js';

export async function recalculateRanksForPeriod(period) {
  const entries = await Leaderboard.find({ period }).sort({ points: -1, wins: -1, updatedAt: 1 });
  const ops = entries.map((entry, idx) => ({
    updateOne: {
      filter: { _id: entry._id },
      update: { $set: { rank: idx + 1 } },
    },
  }));
  if (ops.length > 0) {
    await Leaderboard.bulkWrite(ops);
  }
  return Leaderboard.find({ period }).sort({ rank: 1 });
}

export async function awardPlayerScore({
  userId,
  username,
  game = 'NEO-STRIKE: ZERO',
  pointsDelta = 0,
  winsDelta = 0,
  matchesDelta = 1,
}) {
  let userDoc = null;
  if (userId) {
    userDoc = await User.findById(userId);
  } else if (username) {
    userDoc = await User.findOne({ username });
  }

  const resolvedUsername = userDoc?.username || username;
  if (!resolvedUsername) return;

  if (userDoc) {
    userDoc.stats.totalScore = Math.max(0, (userDoc.stats.totalScore || 0) + pointsDelta);
    userDoc.stats.wins = Math.max(0, (userDoc.stats.wins || 0) + winsDelta);
    userDoc.stats.matchesPlayed = Math.max(0, (userDoc.stats.matchesPlayed || 0) + matchesDelta);
    await userDoc.save();
  }

  const periods = ['weekly', 'monthly', 'all-time'];
  for (const period of periods) {
    const existing = await Leaderboard.findOne({ period, username: resolvedUsername });
    if (existing) {
      existing.points = Math.max(0, existing.points + pointsDelta);
      existing.wins = Math.max(0, existing.wins + winsDelta);
      existing.matches = Math.max(0, existing.matches + matchesDelta);
      if (game) existing.game = game;
      if (userDoc?.avatar) existing.avatar = userDoc.avatar;
      await existing.save();
    } else {
      await Leaderboard.create({
        user: userDoc?._id || null,
        username: resolvedUsername,
        tag: resolvedUsername.slice(0, 4).toUpperCase(),
        team: 'ANJAVASH Competitor',
        game,
        period,
        points: Math.max(0, pointsDelta),
        wins: Math.max(0, winsDelta),
        matches: Math.max(0, matchesDelta),
        avatar: userDoc?.avatar || '',
        country: userDoc?.country || 'GLOBAL',
      });
    }
    await recalculateRanksForPeriod(period);
  }
}
