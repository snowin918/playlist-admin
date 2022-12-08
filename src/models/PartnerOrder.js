import mongoose from "mongoose";
import objectId from "../utils/generateObject";

const { ObjectId, Number, String, Boolean } = mongoose.Schema.Types;

const PartnerOrderSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      unqiue: true,
    },
    user: {
      type: String,
    },
    email: {
      type: String,
      required: true,
    },
    partner: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

// prettier-ignore
export default mongoose.models.PartnerOrder || mongoose.model("PartnerOrder", PartnerOrderSchema);
