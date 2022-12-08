import TrainSession from '../../models/TrainSession';
import User from '../../models/User';
import connectDb from '../../utils/connectDb';
import objectId from '../../utils/generateObject';
import { verifyToken } from '../../utils/verify';

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case 'GET':
      await handleGetRequest(req, res);
      break;
    case 'POST':
      await handlePostRequest(req, res);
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
    const userId = user.id;

    //get the count of TrainSessions for this user created in the last 24 hours
    const sessions = await (
      await TrainSession.find({
        user: userId,
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      })
    ).reverse();

    let count = sessions.length;

    return res.status(200).json({ sessions, count });
  } catch (error) {
    console.error(error);
    return res.status(403).send('Please login again');
  }
}
