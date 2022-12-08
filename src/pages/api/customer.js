import Customer from "../../models/Customer";
import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";

connectDb();

export default async (req, res) => {
  try {
    const user = await verifyToken(req);
    const userId = user.id;

    const customer = await Customer.find({ userId: userId });

    return res.status(200).json({ customer });
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
};
