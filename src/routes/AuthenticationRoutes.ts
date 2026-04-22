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
  signInGet,
  signUpPage,
} from "../controller/auth.controller.ts";
import { passport } from "../middleware/localUserAuth.ts";
const authRouter: authenticationRoute = Router();

authRouter.get("/", signUpPage);
authRouter.get("/logIn", signInGet);
authRouter.get(
  "/user/dashboard",
  passport.authenticate("jwt", { session: false, failureRedirect: "/logIn" }),
  getDashboard,
);

authRouter.post("/signUp", getSignUp);
authRouter.post(
  "/signIn/user",
  getSignIn,
);

authRouter.get("/forget/password", forgotPasswordPage);
authRouter.get("/forget/password/reset", resetPassword);
authRouter.get("/forget/password/reset/page", resetPasswordPage);
authRouter.patch("/forget/password/reset/change", changePassword);
authRouter.post("/forget/password/oldpass", getPrvPassword);

export { authRouter };
