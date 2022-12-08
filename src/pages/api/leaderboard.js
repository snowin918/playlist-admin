import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";
import Leaderboard from "../../models/Leaderboard";
import uuidv4 from "uuid/v4";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handleGetRequest(req, res) {
  const { size } = req.query;
  try {
    const user = await verifyToken(req);

    if (!user.sharedToken) {
      user.sharedToken = uuidv4();
      await user.save();
    }

    const leaderboard = await Leaderboard.findOne({ user: user._id });

    const leaderboards = await Leaderboard.find()
      .populate({
        path: "user",
        select: "name -_id",
      })
      .sort({ points: -1, createdAt: 1 })
      .limit(parseInt(size));

    res
      .status(200)
      .json({ leaderboards, sharedToken: user.sharedToken, leaderboard });
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}
