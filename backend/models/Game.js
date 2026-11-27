import mongoose from 'mongoose';

export const GAME_CATEGORIES = [
  'Action Games',
  'Shooting Games',
  'Racing Games',
  'Adventure Games',
  'Sports Games',
  'Strategy Games',
];

const gameSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Game title is required'],
      trim: true,
      maxlength: 100,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: 1000,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: GAME_CATEGORIES,
      index: true,
    },
    image: {
      type: String,
      default: '/images/game-shooter.jpg',
    },
    platform: {
      type: String,
      default: 'PC / Cross-Play',
    },
    status: {
      type: String,
      enum: ['Active', 'Beta', 'Maintenance', 'Archived'],
      default: 'Active',
      index: true,
    },
    releaseDate: {
      type: Date,
      default: Date.now,
    },
    playerCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    players: {
      type: String,
      default: '0',
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    mode: {
      type: String,
      default: 'Competitive Arena',
    },
    badge: {
      type: String,
      default: 'RANKED LIVE',
    },
    trending: {
      type: Boolean,
      default: false,
      index: true,
    },
    popular: {
      type: Boolean,
      default: false,
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

gameSchema.virtual('id').get(function getId() {
  return this.slug || this._id?.toString();
});

gameSchema.index({ title: 'text', description: 'text', category: 'text' });

const Game = mongoose.model('Game', gameSchema);
export default Game;
