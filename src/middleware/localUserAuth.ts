import passport from "passport";
import LocalStrategyes from "passport-local";
import { pool } from "../databases/mysql.connecton.ts";
import type { QueryResult, RowDataPacket } from "mysql2/promise";
import { serviceComparePassword } from "../services/hash.services.ts";
import jwt from "passport-jwt";
import type { Request } from "express";
import dotenv from "dotenv";
dotenv.config();

const LocalStrategy = LocalStrategyes.Strategy;
const JwtStrategy = jwt.Strategy;

const cookieExtractor = function(req: Request) {
  let token = null;
  if (req && req.cookies) {
    token = req.cookies['token'];
  }
  return token;
};

passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "passwd" },
    async function verify(username, password, cb) {
      try {
        const [result] = await pool.query<RowDataPacket[]>(
          `select * from users where email = ?`,
          username,
        );

        if (!result || result.length === 0) {
          console.log("inside of NOt result");
          return cb(null, false, { message: "Incorrect email Or password" });
        }

        const isValid: boolean = await serviceComparePassword(
          password,
          result[0]?.passwd,
        );

        if (!isValid) {
          return cb(null, false, { message: "Incorrect email Or password" });
        }

        return cb(null, result[0]);
      } catch (err) {
        console.log(err);
        return cb(err);
      }
    },
  ),
);

const ops = {
  jwtFromRequest: cookieExtractor,
  secretOrKey: process.env.JWT_SECRET as string,
};

passport.use(
  new JwtStrategy(ops, async function (
    jwt_payload: { email: any },
    next: (arg0: unknown, arg1: boolean) => any,
  ) {
    try {
      const user = jwt_payload.email;
      const q = `select * from users where email = ?`;
      const [result]: any = await pool.query(q, [user]);
      if (result && result.length > 0 && result[0]?.id) {
        return next(null, result);
      } else {
        return next(null, false);
      }
    } catch (error) {
      return next(error, false);
    }
  }),
);

export { passport };
