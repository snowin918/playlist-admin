import Order from "../../models/Order";
import Product from "../../models/Product";
import { verifyToken } from "../../utils/verify";
import connectDb from "../../utils/connectDb";

connectDb();

export default async (req, res) => {
  try {
    const user = await verifyToken(req);
    const userId = user.id;
    const orders = await Order.find({ user: userId })
      .sort({ createdAt: "desc" })
      .populate({
        path: "products.product",
        model: Product,
      });
    return res.status(200).json({ orders });
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
};
