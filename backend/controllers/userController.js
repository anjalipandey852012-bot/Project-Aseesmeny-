import TournamentRegistration from '../models/TournamentRegistration.js';
import Leaderboard from '../models/Leaderboard.js';
import Notification from '../models/Notification.js';
import CommunityPost from '../models/CommunityPost.js';

export async function getDashboard(req, res, next) {
  try {
    const user = req.user;

    const [registrations, rankings, unreadNotifications, postCount] = await Promise.all([
      TournamentRegistration.find({ user: user._id })
        .populate('tournament', 'name game startDate prizePool status banner format')
        .sort({ createdAt: -1 }),
      Leaderboard.find({ username: user.username }).select('period rank points wins matches'),
      Notification.countDocuments({ user: user._id, isRead: false }),
      CommunityPost.countDocuments({ author: user._id }),
    ]);

    return res.status(200).json({
      success: true,
      dashboard: {
        profile: user.toSafeObject(),
        registrations,
        rankings,
        unreadNotifications,
        postsCount: postCount,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getProfile(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user.toSafeObject(),
  });
}

export async function updateProfile(req, res, next) {
  try {
    const { fullName, bio, favoriteGame, country } = req.body;
    const user = req.user;

    if (fullName !== undefined) {
      if (String(fullName).trim().length < 2) {
        return res.status(400).json({ success: false, message: 'Full name must be at least 2 characters.' });
      }
      user.fullName = String(fullName).trim();
    }
    if (bio !== undefined) user.bio = String(bio).trim().slice(0, 280);
    if (favoriteGame !== undefined) user.favoriteGame = String(favoriteGame).trim();
    if (country !== undefined) user.country = String(country).trim().toUpperCase().slice(0, 12);

    user.recentActivity.unshift({ action: 'Profile Updated', detail: 'Updated arena profile details' });
    user.recentActivity = user.recentActivity.slice(0, 15);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
}

export async function uploadAvatar(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a valid image file.' });
    }

    const avatarUrl = `/uploads/${req.file.filename}`;
    req.user.avatar = avatarUrl;
    req.user.recentActivity.unshift({ action: 'Avatar Updated', detail: 'Uploaded new profile avatar' });
    req.user.recentActivity = req.user.recentActivity.slice(0, 15);
    await req.user.save();

    await Leaderboard.updateMany({ username: req.user.username }, { $set: { avatar: avatarUrl } });

    return res.status(200).json({
      success: true,
      message: 'Avatar uploaded successfully.',
      avatar: avatarUrl,
      user: req.user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
}

export async function getActivity(req, res) {
  return res.status(200).json({
    success: true,
    activity: req.user.recentActivity || [],
  });
}
