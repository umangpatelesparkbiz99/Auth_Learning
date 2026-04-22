import passport from "passport";
import googleAuth from "passport-google-oauth20";
import { pool } from "../databases/mysql.connecton.ts";

const GoogleStrategy = googleAuth.Strategy;

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID + "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET + "",
      callbackURL: "http://localhost:4000/auth/google/callback",
    },
    async function verify(accessToken, refreshToken, profile, next) {
      try {
        const email = profile?.emails?.[0]?.value;
        if (!email) {
            return next(new Error("No email found in Google Profile"), false);
        }

        const [rows]: any = await pool.query(`SELECT * FROM users WHERE email = ?`, [email]);
        
        if (rows && rows.length > 0) {
            return next(null, rows[0]);
        }
        
        // Insert if missing with a randomized stub password since they use Google SSO
        const dummyPassword = Math.random().toString(36).slice(-10); 
        
        const [result]: any = await pool.query(
            `INSERT INTO users (email, passwd, role) VALUES (?, ?, 'user')`,
            [email, dummyPassword]
        );
        
        const [newRows]: any = await pool.query(`SELECT * FROM users WHERE id = ?`, [result.insertId]);
        return next(null, newRows[0]);
      } catch (err) {
        return next(String(err), false);
      }
    },
  ),
);

export { passport };