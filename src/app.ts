import express from "express";

import { authRouter } from "./routes/AuthenticationRoutes.ts";
import { isExistsRoute } from "./routes/isExistsRoute.ts";
import cookieParser from "cookie-parser";
import { captchaRoute } from "./routes/captchaRoutes.ts";
import MethodOverride from "method-override";
import session from "express-session";
import passport from "passport";
import { oAuthRouter } from "./routes/googleLoginRoutes.ts";
import { adminRouter } from "./routes/adminRoutes.ts";
const app = express();
import dot from 'dotenv';
dot.config();


app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(MethodOverride("method"));
app.use(
  session({
    secret: "thisisgoodsecret",
    resave: false,
    saveUninitialized: true,
  }),
);

app.use(passport.initialize());
app.use(passport.session());


app.use("/", authRouter);
app.use("/api", isExistsRoute);
app.use("/auth",oAuthRouter)
app.use("/admin",adminRouter);

app.use("/getCaptcha", captchaRoute);

export { app };
