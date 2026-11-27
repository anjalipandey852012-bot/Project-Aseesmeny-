import User from '../models/User.js';
import Game from '../models/Game.js';
import Tournament from '../models/Tournament.js';
import TournamentRegistration from '../models/TournamentRegistration.js';
import CommunityPost from '../models/CommunityPost.js';
import Comment from '../models/Comment.js';

export async function getAdminStats(_req, res, next) {
  try {
    const [
      totalUsers,
      blockedUsers,
      totalGames,
      totalTournaments,
      totalRegistrations,
      totalPosts,
      flaggedPosts,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isBlocked: true }),
      Game.countDocuments(),
      Tournament.countDocuments(),
      TournamentRegistration.countDocuments({ status: { $ne: 'Cancelled' } }),
      CommunityPost.countDocuments(),
      CommunityPost.countDocuments({ isFlagged: true }),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        blockedUsers,
        totalGames,
        totalTournaments,
        totalRegistrations,
        totalPosts,
        flaggedPosts,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getAllUsers(req, res, next) {
  try {
    const search = (req.query.search || '').trim();
    const filter = search
      ? {
          $or: [
            { username: new RegExp(search, 'i') },
            { email: new RegExp(search, 'i') },
            { fullName: new RegExp(search, 'i') },
          ],
        }
      : {};

    const users = await User.find(filter).sort({ createdAt: -1 }).limit(100);
    return res.status(200).json({
      success: true,
      count: users.length,
      users: users.map((u) => u.toSafeObject()),
    });
  } catch (err) {
    return next(err);
  }
}

export async function toggleBlockUser(req, res, next) {
  try {
    const target = await User.findById(req.params.id);
    if (!target) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (target._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Administrators cannot block their own account.',
      });
    }

    target.isBlocked = !target.isBlocked;
    await target.save();

    return res.status(200).json({
      success: true,
      message: target.isBlocked ? 'User account blocked.' : 'User account unblocked.',
      user: target.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
}

export async function getAllRegistrations(_req, res, next) {
  try {
    const registrations = await TournamentRegistration.find()
      .populate('user', 'username email fullName')
      .populate('tournament', 'name game prizePool status startDate')
      .sort({ createdAt: -1 })
      .limit(150);

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getModeratedPosts(_req, res, next) {
  try {
    const posts = await CommunityPost.find()
      .populate('author', 'username email role')
      .sort({ isFlagged: -1, createdAt: -1 })
      .limit(100);

    return res.status(200).json({
      success: true,
      count: posts.length,
      posts,
    });
  } catch (err) {
    return next(err);
  }
}

export async function clearPostFlag(req, res, next) {
  try {
    const post = await CommunityPost.findByIdAndUpdate(
      req.params.id,
      { $set: { isFlagged: false, reports: [] } },
      { new: true }
    );
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Post flag cleared.',
      post,
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteCommunityPostAdmin(req, res, next) {
  try {
    const post = await CommunityPost.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }
    await Comment.deleteMany({ post: post._id });
    return res.status(200).json({
      success: true,
      message: 'Post removed by administrator.',
    });
  } catch (err) {
    return next(err);
  }
}
