import jwt from "jsonwebtoken";

export const verifyToken = async (token: string) => jwt.verify(token, process.env.JWT_SECRET!);

export const verifyAdminToken = async (token: string) => {
  const secret = process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET!;
  const decoded = jwt.verify(token, secret);

  if (typeof decoded !== "object" || !decoded || decoded["admin"] !== true) {
    throw new Error("Invalid admin token");
  }

  return decoded as { admin: boolean; email?: string; iat?: number; exp?: number };
};
