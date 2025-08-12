import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { configs } from './index';
import { UserModel } from '../models/users';

passport.use(
  new GoogleStrategy(
    {
      clientID: configs.GOOGLE_CLIENT_ID as string,
      clientSecret: configs.GOOGLE_CLIENT_SECRET as string,
      callbackURL: configs.GOOGLE_CALLBACK_URL as string,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        //Extract essential profile data
        const email = profile.emails?.[0]?.value;

        const first_name =
          profile.name?.givenName.trim() ?? profile.displayName.split(' ')[0];

        const last_name =
          profile.name?.familyName.trim() ?? profile.displayName.split(' ')[1];

        const avatar = profile.photos?.[0]?.value;

        if (!email) {
          return done(new Error('No email returned from Google'), undefined);
        }

        // Find existing user
        let user: any = await UserModel.findOne({ email });

        if (!user) {
          // Create new user
          user = new UserModel({
            first_name,
            last_name,
            email,
            profile_pic: avatar,
            provider: 'google',
            isEmailVerified: true,
          });

          await user.save();
        } else {
          // Update user profile with latest Google data if needed
          let updated = false;

          if (!user.providerId) {
            user.providerId = profile.id;
            updated = true;
          }

          if (!user.avatar && avatar) {
            user.profile_pic = avatar;
            updated = true;
          }

          if (updated) {
            await user.save();
          }
        }

        return done(null, user);
      } catch (error) {
        console.error('Google OAuth Error:', error);
        return done(error as Error, undefined);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user as any);
});

export default passport;
