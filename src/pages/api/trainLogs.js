import TrainLog from '../../models/TrainLog';
import jwt from 'jsonwebtoken';
import connectDb from '../../utils/connectDb';
import { verifyToken } from '../../utils/verify';

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case 'GET':
      await handleGetRequest(req, res);
      break;
    case 'PUT':
      await handlePutRequest(req, res);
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

    const logs = await TrainLog.find({ user: userId })
      .sort({
        date: 'desc',
      })
      .limit(100);
    return res.status(200).json({ logs });
  } catch (error) {
    console.error(error);
    return res.status(403).send('Please login again');
  }
}

async function handlePutRequest(req, res) {
  const {
    user: user,
    problem: problem,
    answer: answer,
    yourAnswer: yourAnswer,
    correct: correct,
    time: time,
    module: module,
    difficulty: difficulty,
    timeSpent: timeSpent,
    sessionId: sessionId,
  } = req.body.params;
  if (!req.body.headers.Authorization) {
    return res.status(401).send('No authorization token - PUT');
  }
  try {
    const { userId } = jwt.verify(
      req.body.headers.Authorization,
      process.env.JWT_SECRET
    );

    let date = new Date();

    let log = await new TrainLog({
      user,
      date,
      problem,
      answer,
      yourAnswer,
      correct,
      time,
      module,
      difficulty,
      timeSpent,
      sessionId,
    }).save();

    return res.status(200).json({ log });
  } catch (error) {
    console.error(error);
    return res.status(403).send('Please login again');
  }
}
