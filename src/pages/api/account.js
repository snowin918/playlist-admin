import User from '../../models/User';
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
      });
    } else {
      return res.status(404).send('User not found');
    }
  } catch (error) {
    console.log(error);
    return res.status(403).send('Invalid token');
  }
}

async function handlePutRequest(req, res) {
  const { _id, roles, action } = req.body;
  if (action === 'update') {
    const user = await User.findById(_id);
    user.roles = roles;
    await user.save();
  }
  return res.status(203).send('User updated');
}
