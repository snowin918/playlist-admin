import Order from "../../models/Order";
import Product from "../../models/Product";
import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";

connectDb();

export default async (req, res) => {
  try {
    await verifyToken(req);
    const orders = await Order.find({}).sort({ createdAt: "desc" }).populate({
      path: "products.product",
      model: Product,
    });
    return res.status(200).json({ orders });
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
};
