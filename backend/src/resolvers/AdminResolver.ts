import {
  Resolver,
  Mutation,
  Query,
  Arg,
  Ctx,
  ObjectType,
  Field,
  Int,
} from "type-graphql";
import { Response } from "express";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import { TempUser } from "../entity/TempUser";
import { Admin } from "../entity/Admin";
import bcrypt from "bcrypt"

@ObjectType()
class AdminAuthResponse {
  @Field()
  success: boolean;

  @Field()
  message: string;
}

@ObjectType()
class AdminDashboardResponse {
  @Field(() => Int)
  totalUsers: number;

  @Field(() => Int)
  pendingVerifications: number;

  @Field()
  message: string;
}

@Resolver()
export class AdminResolver {
  private adminSecret = process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET!;

  @Mutation(() => AdminAuthResponse)
  async adminLogin(
    @Arg("email") email: string,
    @Arg("password") password: string,
    @Ctx() ctx: { res: Response },
  ): Promise<AdminAuthResponse> {
    const adminRepo = AppDataSource.getRepository(Admin);
    const adminRecord = await adminRepo.findOne({ where: { email } });
    const envAdminEmail = process.env.ADMIN_EMAIL || "admin";
    const envAdminPassword = process.env.ADMIN_PASSWORD || "admin123";

    console.log(password, email)

    const validCredentials = adminRecord
      ? bcrypt.compareSync(password, adminRecord.password)
      : email === envAdminEmail && password === envAdminPassword;

    if (!validCredentials) {
      return {
        success: false,
        message: "Invalid admin credentials.",
      };
    }

    const token = jwt.sign({ admin: true, email }, this.adminSecret, {
      expiresIn: "1d",
    });

    ctx.res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "strict" : "none",
      maxAge: 1000 * 60 * 60 * 24,
    });

    return {
      success: true,
      message: "Admin login successful.",
    };
  }

  @Mutation(() => AdminAuthResponse)
  adminLogout(@Ctx() ctx: { res: Response }): AdminAuthResponse {
    ctx.res.clearCookie("adminToken");
    return {
      success: true,
      message: "Admin logged out.",
    };
  }

  @Query(() => AdminDashboardResponse)
  async adminDashboard(
    @Ctx() ctx: { admin: { admin: boolean } | null },
  ): Promise<AdminDashboardResponse> {
    if (!ctx.admin?.admin) {
      throw new Error("Unauthorized access.");
    }

    const totalUsers = await AppDataSource.getRepository(User).count();
    const pendingVerifications = await AppDataSource.getRepository(TempUser).count();

    return {
      totalUsers,
      pendingVerifications,
      message: "Admin dashboard data loaded successfully.",
    };
  }
}
