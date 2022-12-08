import Save from "../../models/Save";
import connectDb from "../../utils/connectDb";
import objectId from "../../utils/generateObject";
import { verifyToken } from "../../utils/verify";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    case "POST":
      await handlePostRequest(req, res);
      break;
    case "PUT":
      await handlePutRequest(req, res);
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

    var saves = await Save.find({ ownerId: userId });
    return res.status(200).json({ saves });
  } catch (error) {
    console.log(error);
    return res.status(403).send(error.toString());
  }
}

async function handlePostRequest(req, res) {
  const { selection, name } = req.body.params;

  let userId;

  try {
    connectDb();
    const user = await verifyToken(req);
    userId = user.id;
  } catch (error) {
    console.log(error);
    return res.status(403).send("Invalid token");
    return;
  }

  try {
    let ownerId = userId;
    const save = await new Save({
      _id: objectId(),
      ownerId,
      name,
      selection,
    }).save();
    console.log(save);
    return res.status(201).json(save);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}
