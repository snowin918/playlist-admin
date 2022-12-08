import mongoose from "mongoose";
import objectId from "../utils/generateObject";

const { ObjectId, Number } = mongoose.Schema.Types;

const OrderSchema = new mongoose.Schema(
  {
    _id:{
      type: String,
      unqiue: true,
    },
    user: {
      type: String,
    },
    products: [
      {
        quantity: {
          type: Number,
          default: 1
        },
        product: {
          type: String,
        }
      }
    ],
    email: {
      type: String,
      required: true
    },
    pack:{
      type: String,
      required:false
    },
    total: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// prettier-ignore
export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
