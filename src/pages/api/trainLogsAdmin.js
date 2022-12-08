import TrainLog from "../../models/TrainLog";
import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    case "PUT":
      await handlePutRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handleGetRequest(req, res) {
  try {
    await verifyToken(req);
    const logs = await TrainLog.find({ answer: "Wrong" })
      .sort({
        date: "desc",
      })
      .limit(100);
    return res.status(200).json({ logs });
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}
