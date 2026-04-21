import type { PoolConnection, QueryResult } from "mysql2/promise";
import { pool } from "../databases/mysql.connecton.ts";
import { Router, type Request, type Response } from "express";

const isExists = async (req: Request, res: Response) => {
  const connection: PoolConnection = await pool.getConnection();
  try {
    const email: string = req.body.email as string;
    const q = `select id from users where email = '${email}'`;

    const [result]: any = await connection.execute<QueryResult>(q);

    if (result[0]?.id !== undefined) {
        return res.json({message:"user is exists"})
    }
   return res.status(200).json({ message: "success" });
  } catch (e) {
    console.log(e);
  }
  finally{
    connection.release();
  }
};

const isExistsRoute = Router();

const isUser = async(req:Request,res:Response) =>{
    const connection : PoolConnection = await pool.getConnection();
    try {const email : string = req.body.email as string;
    const q = `select id from users where email = "${email}"`;
     const [result] :any = await connection.execute(q);

     if(result[0]?.id){
        return res.status(200).json({messge:"Good to go"});
     }

     return res.json({message : "user is not exists"});
    }
    catch(e){
        console.log(e);
    }finally{
        connection.release();
    }

}

isExistsRoute.post("/isNew", isExists);
isExistsRoute.post("/isUser",isUser);

export { isExistsRoute };
