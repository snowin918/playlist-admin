import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";
import User from "../../models/User";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "PUT":
      await handlePutRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handlePutRequest(req, res) {
  try {
    connectDb();
    const user = await verifyToken(req);
    let userId = user.id;
    await User.findOneAndUpdate(
      { _id: userId },
      {
        welcomed: true,
      }
    );
    return res.status(200).send("User udpated");
  } catch (error) {
    console.log(error);
    return res.status(403).send("Invalid token");
    return;
  }
}
