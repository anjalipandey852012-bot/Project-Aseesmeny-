import mongoose from 'mongoose';

const leaderboardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    username: {
      type: String,
      required: true,
      trim: true,
    },
    tag: {
      type: String,
      default: 'PRO',
      trim: true,
      maxlength: 10,
    },
    team: {
      type: String,
      default: 'Independent',
      trim: true,
    },
    game: {
      type: String,
      default: 'NEO-STRIKE: ZERO',
      trim: true,
    },
    period: {
      type: String,
      enum: ['weekly', 'monthly', 'all-time'],
      required: true,
      index: true,
    },
    points: {
      type: Number,
      default: 0,
      min: 0,
    },
    wins: {
      type: Number,
      default: 0,
      min: 0,
    },
    matches: {
      type: Number,
      default: 0,
      min: 0,
    },
    rank: {
      type: Number,
      default: 1,
      min: 1,
    },
    avatar: {
      type: String,
      default: '',
    },
    country: {
      type: String,
      default: 'GLOBAL',
    },
  },
  {
    timestamps: true,
  }
);

leaderboardSchema.index({ period: 1, points: -1, wins: -1 });
leaderboardSchema.index({ period: 1, username: 1 }, { unique: true });

const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
export default Leaderboard;
