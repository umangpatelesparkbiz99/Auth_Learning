import { type NextFunction, type Request, type Response } from "express";
import { pool } from "../databases/mysql.connecton.ts";
import { generateNewCaptcha } from "../services/captcha.generation.ts";
import { type PoolConnection } from "mysql2/promise";
import {
  serviceComparePassword,
  serviceHashPassword,
} from "../services/hash.services.ts";
import { generateToken, verfiyToken } from "../services/jwt.service.ts";
import type { JwtPayload } from "jsonwebtoken";

const signUpPage = (req: Request, res: Response) => {
  const data1 = generateNewCaptcha();
  res.render("users/index", { data1 });
};

// signInPost has been removed as duplicate of getSignIn
const signInGet = async (req: Request, res: Response) => {
  const data1 = generateNewCaptcha();
    res.render("users/login.ejs", { data1 });
};

const getSignUp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email: string = req.body.email as string;
    const passwd: string = req.body.passwd as string;
    const hashPasswd = await serviceHashPassword(passwd);

    const q = `insert into users(email,passwd) values (?,?)`;
    const [result] = await pool.execute(q, [email, `${hashPasswd}`]);

    res.status(201).json({ message: "User created Successfully.." });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getSignIn = async (req: Request, res: Response) => {
  try {
    const email = req.body.emails;
    const passwd = req.body.passwd;
    const remember = req.body.remember || "off";
    console.log(remember);
    const [result]: any = await pool.query(
      `select * from users where email = ?`,
      [email],
    );
    
    if (!result || result.length === 0) {
      return res.redirect("/logIn");
    }

    const isMatch = await serviceComparePassword(passwd, result[0].passwd);
    if (!isMatch) {
      // return a 401 if wrong, the user can navigate back
      return res.status(401).send("Invalid email or password. <a href='/logIn'>Click here to try again</a>.");
    }

    const role = result[0]?.role;

    let maxAge = 1000 * 60 * 60 * 24; // 1 day
    let expiry = "1d";
    if (remember === "on") {
      maxAge = 1000 * 60 * 60 * 24 * 7; // 7 days
      expiry = "7d";
    }

    const token = generateToken({
      email: email,
      passwd: passwd,
      role: role,
    }, expiry);

    const idea = `update users set last_login = NOW() where email = ?`;
    await pool.query(idea, [email]);

    if (role === "admin") {
      const q = `select * from users `;
      const [result] = await pool.query(q);

      return res
        .cookie("token", token, { maxAge, httpOnly: true })
        .status(200)
        .render("listing/dashBoard.ejs", { result, role });
    }
    const query = `select email from users`;
    const [ans] = await pool.query(query);
    return res
      .cookie("token", token, { maxAge, httpOnly: true })
      .status(200)
      .render("listing/dashBoard.ejs", { result: ans, role });
  } catch (error) {
    console.log(error);
    res.redirect("/logIn");
  }
};

const getDashboard = async (req: Request, res: Response) => {
  try {
    const user = req.user as any[];
    if (!user || user.length === 0) return res.redirect('/logIn');
    
    const role = user[0].role;
    
    if (role === "admin") {
      const q = `select * from users `;
      const [result] = await pool.query(q);
      return res.status(200).render("listing/dashBoard.ejs", { result, role });
    }
    
    const query = `select email from users`;
    const [ans] = await pool.query(query);
    return res.status(200).render("listing/dashBoard.ejs", { result: ans, role });
  } catch (error) {
    console.log(error);
    res.redirect("/logIn");
  }
};

const forgotPasswordPage = (req: Request, res: Response) => {
  res.render("users/forgetPassword.ejs");
};

const resetPassword = (req: Request, res: Response) => {
  const email = req.query;
  const token = generateToken(email, "15m");
  res
    .cookie("token2", token, {
      maxAge: 1000 * 60 * 15, // 15 minutes
    })
    .redirect("/forget/password/reset/page");
};

const resetPasswordPage = (req: Request, res: Response) => {
  const data = generateNewCaptcha();
  res.render("users/resetPassword.ejs", { data });
};

const changePassword = async (req: Request, res: Response) => {
  try {
    const jwt = req.cookies.token2;
    if (!jwt) return res.status(401).json({ message: "Unauthorized" });

    const decode = verfiyToken(jwt) as JwtPayload;
    const { email } = decode;
    const { passwd } = req.body;
    const hashPasswd = await serviceHashPassword(passwd);

    const q = `update users set passwd = ? where email = ?`;

    const [result]: any = await pool.query(q, [hashPasswd, email]);

    res.status(200).json({ message: "password is change" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getPrvPassword = async (req: Request, res: Response) => {
  try {
    const jwt = req.cookies.token2;
    if (!jwt) return res.status(401).json({ message: "Unauthorized" });
    const decode = verfiyToken(jwt) as JwtPayload;
    const { email } = decode;
    const { passwd } = req.body;

    const q = `select passwd from users where email = ?`;
    const [result]: any = await pool.query(q, [email]);

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch: boolean = await serviceComparePassword(
      passwd,
      result[0].passwd,
    );

    if (isMatch) {
      return res
        .status(200)
        .json({ message: "you can't have new Password as privious Password" });
    }

    res.status(200).json({ message: "good to go" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export {
  signUpPage,
  getSignUp,
  signInGet,
  getSignIn,
  getDashboard,
  forgotPasswordPage,
  resetPassword,
  resetPasswordPage,
  changePassword,
  getPrvPassword,
};
