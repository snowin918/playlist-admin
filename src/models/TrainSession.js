import mongoose from 'mongoose';

const { ObjectId, Number } = mongoose.Schema.Types;

const TrainSessionSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      unqiue: true,
    },
    user: {
      type: String,
    },
    correct: {
      type: Number,
      required: true,
    },
    wrong: {
      type: Number,
      required: true,
    },
    logCount: {
      type: Number,
      required: true,
    },
    sessionId: {
      type: String,
    },
    date: {
      type: Date,
    },
    time: {
      type: Number,
    },
    module: {
      type: String,
    },
    difficulty: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// prettier-ignore
export default mongoose.models.TrainSession || mongoose.model("TrainSession", TrainSessionSchema);
