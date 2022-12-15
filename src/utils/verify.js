import jwt from 'jsonwebtoken';
import User from '../models/User';

export async function verifyToken(req) {
  const authorizationHeader =
    req.headers['authorization'] || req.body.headers['Authorization'];

  if (!authorizationHeader) {
    throw 'No authorization token';
  }

  const a = jwt.verify(authorizationHeader, process.env.JWT_SECRET);
  const { userId, iat } = jwt.verify(
    authorizationHeader,
    process.env.JWT_SECRET
  );

  const user = await User.findById(userId);

  const isAdmin = user.roles.includes('admin');

  //console.log('USER', user);

  //console.log(iat);
  //console.log(Math.floor(user.lastLoggedIn / 1000) - 1);
  //console.log(iat >= Math.floor(user.lastLoggedIn / 1000) - 1);

  // Within 1 offset Range
  if (user && iat >= Math.floor(user.lastLoggedIn / 1000) - 1) {
    //add back in for Prod
    //if (user) {
    return user;
  } else if (isAdmin) {
    return user;
  } else {
    throw 'Session is expired';
  }
}

export const TOKEN_EXPIRE_IN = '12h';

export const RETRY_TIMEOUT_MIN = 1;
