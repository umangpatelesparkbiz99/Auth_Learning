import { type Request, type Response, type NextFunction } from "express";

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user as any[];
  
  // Verify if the user payload contains the correct admin role
  if (user && user[0] && user[0].role === 'admin') {
    return next();
  }
  
  return res.status(403).json({ message: "Forbidden: Admins only" });
};
