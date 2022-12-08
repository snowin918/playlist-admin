import mongoose from 'mongoose';

const { String, Number, Boolean } = mongoose.Schema.Types;
const Schema = mongoose.Schema;

const BitcoinAddressSchema = new mongoose.Schema(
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
    open: {
      type: Boolean,
      default: true,
    },
    address: {
      type: String,
      unique: true,
    },
    amount: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.BitcoinAddress ||
  mongoose.model('BitcoinAddress', BitcoinAddressSchema);
