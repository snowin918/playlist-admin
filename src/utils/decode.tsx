import jwt from 'jsonwebtoken';

export default function expiredJwtCheck(token: string): boolean {
  // Decode the JWT to get the payload
  const decoded = jwt.decode(token);
  console.log('decoded', decoded);
  // Check if the token has expired by comparing the current time
  // with the expiration time (exp claim) in the payload

  if (typeof decoded === 'object' && decoded.exp) {
    const currentTime = new Date().getTime() / 1000;
    if (decoded.exp < currentTime) {
      console.log('expired', decoded.exp);
      return true;
    }
  }
  console.log('not expired');

  return false;
}
