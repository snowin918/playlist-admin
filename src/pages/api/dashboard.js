import User from '../../models/User';
import TrainLog from 'models/TrainLog';
import TrainSession from 'models/TrainSession';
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
    console.log(req.body);
    const user = await verifyToken(req);

    if (user) {
      //find all train sessions for this user
      const trainSessions = await TrainSession.find({ user: user.id });
      //console.log('trainSessions', trainSessions);
      //find all train logs for this user
      const trainLogs = await TrainLog.find({ user: user.id });

      //get the total points for this user across all train sessions and compare with the total points for all users
      const totalPoints = trainSessions.reduce((acc, cur) => {
        return acc + cur.correct;
      }, 0);
      console.log('totalPoints', totalPoints);

      //get an array of the top 100 users by correctCount only if correctCount is greater than 0
      const topUsers = await User.find({ correctCount: { $gt: 0 } })
        .sort({ correctCount: -1 })
        .limit(100);
      console.log('topUsers', topUsers);

      //get user rank by correctCount
      const userRank = topUsers.findIndex((u) => u.id === user.id) + 1;

      //console.log('trainLogs', trainLogs);
      return res.status(200).json({
        _id: user.id,
        id: user.id,
        name: user.name,
        email: user.email || user.username,
        username: user.username,
        token: user.token,
        roles: user.roles,
        services: user.services,
        expires: user.expires,
        difficulty: user.difficulty ? user.difficulty : 0,
        sounds: user.sounds,
        optin: user.optin,
        trainingCount: user.trainingCount,
        welcomed: user.welcomed,
        mediaUrl: user.mediaUrl,
        storeUrl: user.storeUrl,
        partnerRate: user.partnerRate,
        partnerStripe: user.partnerStripe,
        trainSessions: trainSessions,
        trainLogs: trainLogs,
        rank: userRank,
        totalPoints: totalPoints,
      });
    } else {
      return res.status(404).send('User not found');
    }
  } catch (error) {
    console.log(error);
    return res.status(403).send('Invalid token');
  }
}
