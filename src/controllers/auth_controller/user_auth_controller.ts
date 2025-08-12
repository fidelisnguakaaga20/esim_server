import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../../models/users';
import { StatusCodes } from 'http-status-codes';
import { configs } from '../../config';
import { createUserSessionAndToken } from '../../utils/authenticate_helper';

const JWT_SECRET = configs.JWT_SECRET || 'your_jwt_secret';

export const register_user = async (req: Request, res: Response) => {
  const { email, password, first_name, last_name } = req.body;

  try {
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res
        .status(StatusCodes.CONFLICT)
        .json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await UserModel.create({
      email,
      password: hashedPassword,
      first_name,
      last_name,
      isEmailVerified: true,
      provider: 'email',
    });

    const token = await createUserSessionAndToken(req, newUser);

    return res.status(StatusCodes.CREATED).json({
      message: 'User registered successfully',
      data: { id: newUser._id },
      token,
    });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Server error', error });
  }
};

export const login_user = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user: any = await UserModel.findOne({ email });
    if (!user)
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ message: 'Invalid credentials' });

    const token = await createUserSessionAndToken(req, user);

    return res.status(StatusCodes.OK).json({
      token,
      data: req.session.user,
      message: 'success',
    });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Server error', error });
  }
};
