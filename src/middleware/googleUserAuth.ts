import passport from "passport";
import googleAuth from "passport-google-oauth20";
import dot from 'dotenv';
dot.config();
const GoogleStrategy = googleAuth.Strategy;


passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID + "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET + "",
      callbackURL: "http://localhost:4000/auth/google/callback",
    },
    function verify(accessToken, refreshToken, profile, next) {
      return next(null, profile);
    },
  ),
);

passport.serializeUser((user, next) => {
  next(null, user);
});
passport.deserializeUser((user: string, next) => next(null, user));

export{
    passport
}