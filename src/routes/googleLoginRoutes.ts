import { passport } from "../middleware/googleUserAuth.ts";
import { Router, type Request, type Response } from "express";

const oAuthRouter = Router();

oAuthRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["email"] }),
);
oAuthRouter.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req: Request, res: Response) => {
    res.render("listing/googleBoard.ejs");
  },
);
oAuthRouter.get("/google/logout", (req: Request, res: Response) => {
  req.logout(() => {
    res.redirect("/");
  });
});

export { oAuthRouter };
