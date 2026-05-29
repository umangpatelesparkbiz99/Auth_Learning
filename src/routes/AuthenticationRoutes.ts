import { Router as authenticationRoute, Router } from "express";
import {
  changePassword,
  forgotPasswordPage,
  getDashboard,
  getPrvPassword,
  getSignIn,
  getSignUp,
  resetPassword,
  resetPasswordPage,
  signIn,
  signUpPage,
} from "../controller/auth.controller.ts";
import { passport } from "../middleware/localUserAuth.ts";
const authRouter: authenticationRoute = Router();
import dot from 'dotenv';
dot.config();

authRouter.get("/", signUpPage);
authRouter.get("/logIn", signIn);
authRouter.get(
  "/user/dashboard",
  passport.authenticate("local", {
    session: false,
  }),
  getDashboard,
);

authRouter.post("/signUp", getSignUp);
authRouter.post("/signIn/user", getSignIn);

authRouter.get("/forget/password", forgotPasswordPage);
authRouter.get("/forget/password/reset", resetPassword);
authRouter.get("/forget/password/reset/page", resetPasswordPage);
authRouter.patch("/forget/password/reset/change", changePassword);
authRouter.post("/forget/password/oldpass", getPrvPassword);

export { authRouter };
