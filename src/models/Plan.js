import mongoose from "mongoose";
import objectId from "../utils/generateObject";

const { String, Number, ObjectId } = mongoose.Schema.Types;

const PlanSchema = new mongoose.Schema(
  {
    _id: { type: String, unique: true },
    planId: {
      type: String,
    },
    label: {
      type: String,
    },
    planBillingFrequency: {
      type: String,
    },
    price: {
      type: Number,
    },
    active: {
      type: Boolean,
      default: true,
    },
    sort: {
      type: Number,
    },
    paypalId: {
      type: String,
    },
  },
  { collection: "Plans" }
);

// prettier-ignore
export default mongoose.models.Plan || mongoose.model("Plan", PlanSchema)
