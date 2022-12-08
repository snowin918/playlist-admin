import mongoose from 'mongoose';
import objectId from '../utils/generateObject';

const { ObjectId, Number } = mongoose.Schema.Types;

const PromocodeSchema = new mongoose.Schema(
  {
    promoCode: {
      type: String,
      required: true,
    },
    promoId: {
      type: String,
      required: true,
    },
    discount: {
      type: Number,
      required: false,
    },
    active: {
      type: Boolean,
      required: true,
      default: true,
    },
    expires: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// prettier-ignore
export default mongoose.models.Promocode || mongoose.model("Promocode", PromocodeSchema);
