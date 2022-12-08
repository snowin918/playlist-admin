import mongoose from 'mongoose';

const { String, Number } = mongoose.Schema.Types;
const Schema = mongoose.Schema;

const LeaderboardSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: String,
      ref: 'User',
    },
    correct: {
      type: Number,
      required: true,
    },
    incorrect: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    points: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Leaderboard ||
  mongoose.model('Leaderboard', LeaderboardSchema);
