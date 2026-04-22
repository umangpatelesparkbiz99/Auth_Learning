import { passport } from "../middleware/googleUserAuth.ts";
import { Router, type Request, type Response } from "express";
import { generateToken } from "../services/jwt.service.ts";

const oAuthRouter = Router();

oAuthRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["email", "profile"] }),
);

oAuthRouter.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/" }),
  (req: Request, res: Response) => {
    const user: any = req.user;
    if (!user) return res.redirect("/logIn");

    const token = generateToken({
        email: user.email,
        passwd: user.passwd,
        role: user.role
    }, "7d");

    res.cookie("token", token, {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        httpOnly: true,
    }).redirect("/user/dashboard");
  },
);

oAuthRouter.get("/google/logout", (req: Request, res: Response) => {
    res.clearCookie("token").redirect("/logIn");
});

export { oAuthRouter };
