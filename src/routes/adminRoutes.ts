import { Router as adminRouters, Router ,type Request,type Response} from "express";
import { pool } from "../databases/mysql.connecton.ts";
import { serviceHashPassword } from "../services/hash.services.ts";
import dot from 'dotenv';
import passport from "passport";
dot.config();
const adminRouter: adminRouters = Router();

adminRouter.patch('/change/password',passport.authenticate("local", {
    session: false,
}),async(req:Request,res:Response)=>{
    const connection = await pool.getConnection();

    try {
        const {id} = req.body;
        const {password} = req.body;
        const hashPass = serviceHashPassword(password);
        const q = `update users set passwd = ? where id = ?`;
        const result = await  connection.query(q,[hashPass,id]);
        res.status(201).json({message:"password is change"});
    } catch (error) {
        console.log(error);
    }
})

export{
    adminRouter
}