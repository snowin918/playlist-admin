import jwt from "jsonwebtoken";
import connectDb from "../../utils/connectDb";
import PartnerOrder from "../../models/PartnerOrder";

connectDb();

export default async (req, res) => {
  try {
    const { userId } = jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET
    );

    const partnerOrders = await PartnerOrder.find({ partner: userId }).sort({
      createdAt: "desc",
    });
    return res.status(200).json({ partnerOrders });
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
};
