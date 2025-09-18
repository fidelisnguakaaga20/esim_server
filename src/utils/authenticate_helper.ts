import jwt from 'jsonwebtoken';
import type { Request } from 'express';
import { configs } from '../config';

const { JWT_SECRET } = configs;

export function createUserSessionAndToken(req: Request, user: any) {
  const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, {
    expiresIn: '1d',
  });

  req.session.user = {
    id: user._id,
    email: user.email,
    name: `${user.first_name} ${user.last_name}`,
  };

  return token;
}
