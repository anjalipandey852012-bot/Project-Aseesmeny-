import mongoose from 'mongoose';

const scheduleItemSchema = new mongoose.Schema(
  {
    stage: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const winnerSchema = new mongoose.Schema(
  {
    rank: { type: Number, required: true, min: 1 },
    username: { type: String, required: true, trim: true },
    teamName: { type: String, trim: true, default: '' },
    prize: { type: String, trim: true, default: '' },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { _id: false }
);

const tournamentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Tournament name is required'],
      trim: true,
      maxlength: 140,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    game: {
      type: String,
      required: [true, 'Game name is required'],
      trim: true,
    },
    gameRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Game',
    },
    category: {
      type: String,
      default: 'Shooting Games',
    },
    description: {
      type: String,
      default: 'Official ANJAVASH competitive esports tournament.',
      maxlength: 1200,
    },
    banner: {
      type: String,
      default: '/images/tournament-banner.jpg',
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
      index: true,
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    registrationDeadline: {
      type: Date,
      required: [true, 'Registration deadline is required'],
    },
    prizePool: {
      type: String,
      required: [true, 'Prize pool is required'],
      trim: true,
    },
    prizeValue: {
      type: Number,
      default: 0,
      min: 0,
    },
    maxPlayers: {
      type: Number,
      required: [true, 'Maximum players/slots is required'],
      min: 2,
      default: 64,
    },
    slotsFilled: {
      type: Number,
      default: 0,
      min: 0,
    },
    format: {
      type: String,
      default: 'Double Elimination',
    },
    region: {
      type: String,
      default: 'Global',
    },
    status: {
      type: String,
      enum: ['Upcoming', 'Ongoing', 'Completed'],
      default: 'Upcoming',
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    schedule: {
      type: [scheduleItemSchema],
      default: [],
    },
    winners: {
      type: [winnerSchema],
      default: [],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

const Tournament = mongoose.model('Tournament', tournamentSchema);
export default Tournament;
