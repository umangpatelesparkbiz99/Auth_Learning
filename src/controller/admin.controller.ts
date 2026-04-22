import { type Request, type Response } from "express";
import { pool } from "../databases/mysql.connecton.ts";
import { serviceHashPassword } from "../services/hash.services.ts";

export const changeUserPassword = async (req: Request, res: Response) => {
    try {
        const { id, password } = req.body;

        if (!id || !password) {
            return res.status(400).json({ message: "Missing required fields: id or password" });
        }

        const hashPass = await serviceHashPassword(password);
        const q = `update users set passwd = ? where id = ?`;
        
        await pool.query(q, [hashPass, id]);
        
        res.status(201).json({ message: "password is change" });
    } catch (error) {
        console.log("Admin Change Password Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
