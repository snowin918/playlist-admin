import mongoose from 'mongoose';

const { String, Number, ObjectId } = mongoose.Schema.Types;

const TrainLogSchema = new mongoose.Schema(
  {
    user: { type: String },
    date: Date,
    problem: { type: String },
    answer: {
      type: String,
    },
    yourAnswer: {
      type: String,
    },
    correct: {
      type: Boolean,
    },
    time: {
      type: String,
    },
    module: {
      type: String,
    },
    difficulty: {
      type: String,
    },
    timeSpent: {
      type: Number,
    },
    sessionId: {
      type: String,
    },
  },
  { collection: 'TrainLogs' }
);

// prettier-ignore
export default mongoose.models.TrainLog || mongoose.model("TrainLog", TrainLogSchema);
