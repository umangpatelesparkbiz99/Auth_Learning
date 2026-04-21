import { passport } from "../middleware/googleUserAuth.ts";
import { Router,type Request,type Response } from "express";

const oAuthRouter = Router();

oAuthRouter.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["email"] }),
);
oAuthRouter.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req: Request, res: Response) => {
    res.redirect("/user/dashboard");
  },
);
oAuthRouter.get("auth/google/logout", (req: Request, res: Response) => {
  req.logout(() => {
    res.redirect("/");
  });
});


export{
    oAuthRouter
}
