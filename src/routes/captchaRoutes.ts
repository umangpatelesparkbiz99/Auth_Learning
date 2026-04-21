import {
  Router as captchaRoutes,
  Router,
  type Request,
  type Response,
} from "express";
import { generateNewCaptcha } from "../services/captcha.generation.ts";

const captchaRoute: captchaRoutes = Router();

captchaRoute.get("/", (req: Request, res: Response) => {
  const data1 = generateNewCaptcha();
  res.status(200).json(data1);
});

export { captchaRoute };
