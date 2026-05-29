import passport from "passport";
import LocalStrategyes from "passport-local";
import { pool } from "../databases/mysql.connecton.ts";
import type { RowDataPacket } from "mysql2/promise";
import { serviceComparePassword } from "../services/hash.services.ts";
const LocalStrategy = LocalStrategyes.Strategy;
import dot from 'dotenv';
dot.config();
passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "passwd" },
    async function verify(username, password, cb) {

      // console.log(username +' '+ password);
      const db = await pool.getConnection();
      try {
        const [result] = await db.query<RowDataPacket[]>(
          `select * from users where email = ?`,
          username,
        );
        
        if (!result) {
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

export { passport };
