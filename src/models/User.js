import mongoose from 'mongoose';

const { String, ObjectId } = mongoose.Schema.Types;

const UserSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      tags: { index: true },
    },

    difficulty: {
      type: String,
      required: false,
      default: 'easy',
    },
    sounds: {
      type: Boolean,
      default: true,
    },
    roles: {
      type: Object,
      required: false,
      default: ['user'],
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    serivces: {
      type: Object,
      required: false,
    },
    'services.password': {
      type: Object,
      required: false,
    },
    'services.password.bcrypt': {
      type: String,
      required: true,
      select: false,
    },
    token: {
      type: String,
      required: false,
    },
    expires: {
      type: Number,
      required: false,
    },
    facebook: {
      type: {
        id: String,
        token: String,
        imageURL: String,
        name: String,
      },
      required: false,
    },
    twitter: {
      type: {
        id: String,
        token: String,
      },
      required: false,
    },
    google: {
      type: {
        id: String,
        token: String,
        name: String,
        imageURL: String,
      },
      required: false,
    },
    optin: {
      type: Boolean,
      default: true,
    },
    trainingCount: {
      type: Number,
    },
    correctCount: {
      type: Number,
    },
    lastLoggedIn: {
      type: Number,
      required: false,
    },
    retryPasswordCount: {
      type: Number,
      default: 0,
      required: false,
    },
    lastRetryPassword: {
      type: Number,
      required: false,
    },
    sharedToken: {
      type: String,
    },
    welcomed: {
      type: Boolean,
      default: false,
    },
    partnerRate: {
      type: Number,
      required: false,
    },
    partnerStripe: {
      type: String,
      required: false,
    },
    storeUrl: {
      type: String,
      required: false,
      default: '?',
    },
    mediaUrl: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
