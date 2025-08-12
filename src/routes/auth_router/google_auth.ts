import type { Request, Response, NextFunction } from 'express';
import express from 'express';
import passport from 'passport';
import { createUserSessionAndToken } from '../../utils/authenticate_helper';
import { configs } from '../../config';

const { FRONTEND_URL } = configs;

const router = express.Router();

router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    state: 'login',
  })
);

router.get(
  '/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/api/v1/google_auth/failed',
    // successRedirect: '/api/v1/google_auth/success',
  }),
  async (req: Request, res: Response) => {
    const user = req.user as any;

    // Generate JWT
    const token = await createUserSessionAndToken(req, user);

    // res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);

    const redirectUrl = `${FRONTEND_URL}/auth/callback?token=${token}`;

    res.redirect(redirectUrl);

    // res.cookie('auth_token', token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   sameSite: 'lax',
    //   maxAge: 7 * 24 * 60 * 60 * 1000,
    // });

    // res.status(200).json({
    //   message: 'Login successful',
    //   token,
    //   data: req.session.user,
    // });
  }
);

router.get('/success', (_req: Request, res: Response) => {
  // res.send(`Hello, ${(req.user as any).displayName}`);

  res.json({ message: 'account created successfully' });
});

router.get('/failed', (_req: Request, res: Response) => {
  // res.send('Login Failed');

  res.json({ message: 'Failed to create account' });
});

router.get('/logout', (req: Request, res: Response, next: NextFunction) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/');
  });
});

export default router;
