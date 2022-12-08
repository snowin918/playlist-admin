import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";
import TrainLog from "../../models/TrainLog";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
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
    const type = req.query.type;
    const limit = req.query.limit ? parseInt(req.query.limit) : 1000000;

    let matchQuery = {};

    if (type === "range") {
      matchQuery = { $and: [{ user: userId }, { subRange: 0 }] };
    } else if (type === "subRange") {
      matchQuery = { $and: [{ user: userId }, { subRange: 1 }] };
    } else {
      matchQuery = { user: userId };
    }

    const results = await TrainLog.aggregate([
      { $sort: { date: -1 } },
      { $match: matchQuery },
      {
        $group: {
          _id: "$rangeId",
          ranges: { $push: { answer: "$answer" } },
        },
      },
      {
        $project: {
          _id: "$_id",
          ranges: { $slice: ["$ranges", limit] },
        },
      },
      {
        $project: {
          _id: "$_id",
          total: { $size: ["$ranges"] },
          correct: {
            $size: {
              $filter: {
                input: "$ranges",
                as: "range",
                cond: { $ne: ["$$range.answer", "Wrong"] },
              },
            },
          },
        },
      },
    ]);

    return res.status(200).json(results);
  } catch (error) {
    console.log(error);
    return res.status(403).send(error.toString());
  }
}

async function handleDeleteRequest(req, res) {
  try {
    const user = await verifyToken(req);
    const userId = user.id;

    await TrainLog.deleteMany({ user: userId });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.log(error);
    return res.status(403).send(error.toString());
  }
}
