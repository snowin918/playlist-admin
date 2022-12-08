import mongoose from 'mongoose';
import objectId from '../utils/generateObject';

const { ObjectId, Number, String, Boolean } = mongoose.Schema.Types;

const PartnerLinkSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      unqiue: true,
    },
    userId: {
      type: String,
    },
    orderId: {
      type: String,
    },
    parnterPackId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// prettier-ignore
export default mongoose.models.PartnerLink || mongoose.model("PartnerLink", PartnerLinkSchema);
