import type { Request, Response } from 'express';
import Payment_Transaction_Model from '../../models/payment_transaction';
import { StatusCodes } from 'http-status-codes';

export const create_payment_transaction = async (
  req: Request,
  res: Response
) => {
  try {
    const payment = await Payment_Transaction_Model.create(req.body);

    return res.status(StatusCodes.CREATED).json({
      message: 'success',
      data: payment,
    });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: 'Server error', error });
  }
};

// export const login_user = async (req: Request, res: Response) => {
//   const { email, password } = req.body;

//   try {
//     const user: any = await Payment_Transaction_Model.findOne({ email });
//     if (!user)
//       return res
//         .status(StatusCodes.UNAUTHORIZED)
//         .json({ message: 'Invalid credentials' });

//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch)
//       return res
//         .status(StatusCodes.UNAUTHORIZED)
//         .json({ message: 'Invalid credentials' });

//     const token = await createUserSessionAndToken(req, user);

//     return res.status(StatusCodes.OK).json({
//       token,
//       data: req.session.user,
//       message: 'success',
//     });
//   } catch (error) {
//     return res
//       .status(StatusCodes.INTERNAL_SERVER_ERROR)
//       .json({ message: 'Server error', error });
//   }
// };
