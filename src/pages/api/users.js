import User from "../../models/User";
import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";

connectDb();

export default async (req, res) => {
  try {
    const user = await verifyToken(req);
    const userId = user.id;

    const users = await User.find({ _id: { $ne: userId } }).sort({
      createdAt: "desc",
    });
    return res.status(200).json(users);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
};
