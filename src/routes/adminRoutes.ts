import { Router } from "express";
import { passport } from "../middleware/localUserAuth.ts";
import { isAdmin } from "../middleware/adminGuard.ts";
import { changeUserPassword } from "../controller/admin.controller.ts";

const adminRouter = Router();

// Endpoint for admins to change any user's password
adminRouter.patch(
    '/change/password', 
    passport.authenticate('jwt', { session: false }), 
    isAdmin, 
    changeUserPassword
);

export { adminRouter };