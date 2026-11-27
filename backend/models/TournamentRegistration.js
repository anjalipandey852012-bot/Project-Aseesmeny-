import mongoose from 'mongoose';

const tournamentRegistrationSchema = new mongoose.Schema(
  {
    tournament: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tournament',
      required: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    teamName: {
      type: String,
      required: [true, 'Team or gladiator name is required'],
      trim: true,
      maxlength: 80,
    },
    captainTag: {
      type: String,
      required: [true, 'Captain tag is required'],
      trim: true,
      maxlength: 60,
    },
    email: {
      type: String,
      required: [true, 'Contact email is required'],
      lowercase: true,
      trim: true,
    },
    region: {
      type: String,
      default: 'Global / APAC',
      trim: true,
    },
    status: {
      type: String,
      enum: ['Registered', 'CheckedIn', 'Cancelled'],
      default: 'Registered',
      index: true,
    },
    registrationCode: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

tournamentRegistrationSchema.index({ tournament: 1, user: 1 }, { unique: true });

const TournamentRegistration = mongoose.model(
  'TournamentRegistration',
  tournamentRegistrationSchema
);
export default TournamentRegistration;
