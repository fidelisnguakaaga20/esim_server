import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { UserModel } from '../../models/users';
import { StatusCodes } from 'http-status-codes';
import { createUserSessionAndToken } from '../../utils/authenticate_helper';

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
      token,
      data: {
        id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
      },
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
    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ message: 'Invalid credentials' });
    }

    const token = await createUserSessionAndToken(req, user);

    return res.status(StatusCodes.OK).json({
      message: 'success',
      token,
      data: {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
      },
    });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Server error', error });
  }
};