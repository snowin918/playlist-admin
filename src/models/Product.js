import mongoose from "mongoose";

const { String, Number } = mongoose.Schema.Types;

const ProductSchema = new mongoose.Schema({
  _id: {
    type: String,
    unique: true,
  },

  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  sku: {
    type: String,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  mediaUrl: {
    type: String,
    required: true,
  },
  partnerProduct: {
    type: Boolean,
    required: true,
    default: false,
  },
  owner: {
    type: String,
    required: true,
  },
});

// prettier-ignore
export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
