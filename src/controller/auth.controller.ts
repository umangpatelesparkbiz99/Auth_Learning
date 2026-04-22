import { type NextFunction, type Request, type Response } from "express";
import { pool } from "../databases/mysql.connecton.ts";
import { generateNewCaptcha } from "../services/captcha.generation.ts";
import { type PoolConnection } from "mysql2/promise";
import {
  serviceComparePassword,
  serviceHashPassword,
} from "../services/hash.services.ts";
import { generateToken } from "../services/jwt.service.ts";
import { jwtDecode } from "jwt-decode";
import type { JwtPayload } from "jsonwebtoken";

const signUpPage = (req: Request, res: Response) => {
  const data1 = generateNewCaptcha();
  res.render("users/index", { data1 });
};

const signInPost = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  
  try {
    const [reasult]: any = await pool.query(
      `select * from users where email = ?`,
      [email],
    );
    const isMatch = await serviceComparePassword(password, reasult[0].passwd);
    if (isMatch) {
      const payLoad = { id: reasult[0].id, email: email };
      const token = generateToken(payLoad);
      res.json({
        success: true,
        token: `Bearer ${token}`,
      });
    } else {
      res.status(400).json({ error: "Password incorrect" });
    }
  } catch (error) {console.log(error);}
};
const signInGet = async (req: Request, res: Response) => {
  const data1 = generateNewCaptcha();
    res.render("users/login.ejs", { data1 });
};

const getSignUp = async (req: Request, res: Response, next: NextFunction) => {
  const connection: PoolConnection = await pool.getConnection();
  try {
    const email: string = req.body.email as string;
    const passwd: string = req.body.passwd as string;
    const hashPasswd = await serviceHashPassword(passwd);

    const q = `insert into users(email,passwd) values (?,?)`;
    const [result] = await connection.execute(q, [email, `${hashPasswd}`]);

    res.status(201).json({ message: "User created Successfully.." });
  } catch (e) {
    console.log(e);
    res.status(401).json(JSON.stringify(e));
  }
};

const getSignIn = async (req: Request, res: Response) => {
  const connection = await pool.getConnection();
  try {
    const email = req.body.emails;
    const passwd = req.body.passwd;
    const remember = req.body.remember || "off";
    console.log(remember);
    const [result]: any = await connection.query(
      `select role from users where email = ?`,
      [email],
    );
    const role = result[0].role;
    const token = generateToken({
      email: email,
      passwd: passwd,
      role: role,
    });
    let maxAge = 1000 * 60 * 60 * 24; // 1 day
    if (remember === "on") {
      maxAge = 1000 * 60 * 60 * 24 * 7; // 7 days
    }

    const idea = `update users set last_login = NOW() where email = "${email}"`;
    await connection.query(idea);

    if (role === "admin") {
      const q = `select * from users `;
      const [result] = await connection.query(q);

      return res
        .cookie("token", token, { maxAge })
        .status(200)
        .render("listing/dashBoard.ejs", { result, role });
    }
    const query = `select email from users`;
    const [ans] = await connection.query(query);
    return res
      .cookie("token", token, { maxAge })
      .status(200)
      .render("listing/dashBoard.ejs", { result: ans, role });
  } catch (error) {
    console.log(error);
    res.redirect("/logIn");
  }
};

const getDashboard = (req: Request, res: Response) => {
  res.render("listing/dashBoard.ejs");
};

const forgotPasswordPage = (req: Request, res: Response) => {
  res.render("users/forgetPassword.ejs");
};

const resetPassword = (req: Request, res: Response) => {
  const email = req.query;
  const token = generateToken(email);
  res
    .cookie("token2", token, {
      maxAge: 1000 * 60 * 5, // 15 minutes
    })
    .redirect("/forget/password/reset/page");
};

const resetPasswordPage = (req: Request, res: Response) => {
  const data = generateNewCaptcha();
  res.render("users/resetPassword.ejs", { data });
};

const changePassword = async (req: Request, res: Response) => {
  const connection: PoolConnection = await pool.getConnection();
  try {
    const jwt = req.cookies.token2;
    if (!jwt) return res.status(401).json({ message: "Unauthorized" });

    const decode = jwtDecode<JwtPayload>(jwt);
    const { email } = decode;
    const { passwd } = req.body;
    const hashPasswd = await serviceHashPassword(passwd);

    const q = `update users set passwd = ? where email = ?`;

    const [result]: any = await connection.query(q, [hashPasswd, email]);

    res.status(200).json({ message: "password is change" });
  } catch (error) {
    console.log(error);
  }
};

const getPrvPassword = async (req: Request, res: Response) => {
  const connection: PoolConnection = await pool.getConnection();
  try {
    const jwt = req.cookies.token2;
    if (!jwt) return res.status(401).json({ message: "Unauthorized" });
    const decode = jwtDecode<JwtPayload>(jwt);
    const { email } = decode;
    const { passwd } = req.body;

    const q = `select passwd from users where email = ?`;
    const [result]: any = await connection.query(q, [email]);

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
  }
};

export {
  signUpPage,
  getSignUp,
  signInGet,
  signInPost,
  getSignIn,
  getDashboard,
  forgotPasswordPage,
  resetPassword,
  resetPasswordPage,
  changePassword,
  getPrvPassword,
};
