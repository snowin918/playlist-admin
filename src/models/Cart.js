import mongoose from "mongoose";
import Product from "./Product"
import objectId from "../utils/generateObject";
const { ObjectId, Number } = mongoose.Schema.Types;

const CartSchema = new mongoose.Schema({
  _id : {
    type: String,
    unique: true,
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
  ]
});

export default mongoose.models.Cart || mongoose.model("Cart", CartSchema);
