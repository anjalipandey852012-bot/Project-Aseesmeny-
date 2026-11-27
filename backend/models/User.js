import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const activitySchema = new mongoose.Schema(
  {
    action: { type: String, required: true, trim: true },
    detail: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [80, 'Full name cannot exceed 80 characters'],
    },
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      minlength: [3, 'Username must be at least 3 characters'],
      maxlength: [24, 'Username cannot exceed 24 characters'],
      match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    avatar: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      maxlength: [280, 'Bio cannot exceed 280 characters'],
      default: 'Competitive gladiator in the ANJAVASH Cyber Arena.',
    },
    favoriteGame: {
      type: String,
      default: 'NEO-STRIKE: ZERO',
    },
    country: {
      type: String,
      default: 'GLOBAL',
      maxlength: 12,
    },
    isBlocked: {
      type: Boolean,
      default: false,
      index: true,
    },
    stats: {
      totalScore: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      matchesPlayed: { type: Number, default: 0 },
      tournamentsWon: { type: Number, default: 0 },
    },
    achievements: {
      type: [String],
      default: ['Arena Initiate'],
    },
    recentActivity: {
      type: [activitySchema],
      default: [],
    },
    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpire: {
      type: Date,
      select: false,
    },
    lastLogin: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ 'stats.totalScore': -1 });

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  return next();
});

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    fullName: this.fullName,
    username: this.username,
    email: this.email,
    role: this.role,
    avatar: this.avatar,
    bio: this.bio,
    favoriteGame: this.favoriteGame,
    country: this.country,
    isBlocked: this.isBlocked,
    stats: this.stats,
    achievements: this.achievements,
    recentActivity: this.recentActivity,
    lastLogin: this.lastLogin,
    createdAt: this.createdAt,
  };
};

const User = mongoose.model('User', userSchema);
export default User;
