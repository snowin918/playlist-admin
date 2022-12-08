import jwt from "jsonwebtoken";
import connectDb from "../../utils/connectDb";
import ActivityFeed from "../../models/ActivityFeed";

connectDb();

export default async (req, res) => {
  try {
    const { userId } = jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET
    );

    const activityFeeds = await ActivityFeed.find({ user: userId })
      .sort({ createdAt: "desc" })
      .limit(10);

    return res.status(200).json(activityFeeds);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
};
