import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import Cart from "../../models/Cart";
import connectDb from "../../utils/connectDb";
import objectId from "../../utils/generateObject";
import { verifyToken } from "../../utils/verify";

connectDb();

const { ObjectId } = mongoose.Types;

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    case "PUT":
      await handlePutRequest(req, res);
      break;
    case "DELETE":
      await handleDeleteRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handleGetRequest(req, res) {
  try {
    const user = await verifyToken(req);
    const userId = user.id;

    var cart = await Cart.findOne({ user: userId });

    if (!cart) {
      var cart = await new Cart({ _id: objectId(), user: userId }).save();
    }

    const getCart = await Cart.findOne({ user: userId }).populate({
      path: "products.product",
      model: "Product",
    });
    return res.status(200).json(getCart.products);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}

async function handlePutRequest(req, res) {
  const { quantity, productId } = req.body;
  try {
    const user = await verifyToken(req);
    const userId = user.id;
    // Get user cart based on userId
    var cart = await Cart.findOne({ user: userId });

    if (!cart) {
      var cart = await new Cart({ _id: objectId(), user: userId }).save();
    }
    // Check if product already exists in cart
    const productExists = cart.products.some((doc) =>
      ObjectId(productId).equals(doc.product)
    );
    // If so, increment quantity (by number provided to request)
    if (productExists) {
      await Cart.findOneAndUpdate(
        { _id: cart._id, "products.product": productId },
        { $inc: { "products.$.quantity": quantity } }
      );
    } else {
      // If not, add new product with given quantity
      const newProduct = { quantity, product: productId };
      await Cart.findOneAndUpdate(
        { _id: cart._id },
        { $addToSet: { products: newProduct } }
      );
    }
    return res.status(200).send("Cart updated");
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}

async function handleDeleteRequest(req, res) {
  const { productId } = req.query;
  try {
    const user = await verifyToken(req);
    const userId = user.id;
    const cart = await Cart.findOneAndUpdate(
      { user: userId },
      { $pull: { products: { product: productId } } },
      { new: true }
    ).populate({
      path: "products.product",
      model: "Product",
    });
    return res.status(200).json(cart.products);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}
