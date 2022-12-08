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
    const sessions = await (
      await TrainSession.find({ user: userId })
    ).reverse();
    return res.status(200).json(sessions);
  } catch (error) {
    console.error(error);
    return res.status(403).send('Please login again');
  }
}

async function handlePostRequest(req, res) {
  const { wrong, correct, module, time, sessionId, difficulty, logCount } =
    req.body.params;
  try {
    const user = await verifyToken(req);
    const userId = user.id;
    const session = await new TrainSession({
      _id: objectId(),
      user: userId,
      module,
      difficulty,
      correct,
      wrong,
      time,
      logCount,
      sessionId,
    }).save();

    //update the user record to increment the correctCount and trainingCount
    await User.findOneAndUpdate(
      { _id: userId },
      {
        $inc: {
          correctCount: correct,
          trainingCount: logCount,
        },
      }
    );

    return res.status(201).json(session);
  } catch (error) {
    console.error(error);
    return res.status(500).send('Server error in creating session');
  }
}
