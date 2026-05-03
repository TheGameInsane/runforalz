import {
  Resolver,
  Mutation,
  Arg,
  Query,
  Ctx,
  ObjectType,
  Field,
  InputType,
  registerEnumType,
} from "type-graphql";
import { User } from "../entity/User";
import { AppDataSource } from "../data-source";
import jwt from "jsonwebtoken";
import { TempUser } from "../entity/TempUser";
import { Response } from "express";
import { sendMail } from "../utils/sendOtp";
import bcrypt from "bcrypt"

enum StatusCode {
  TOKEN_VERIFIED,
  INVALID_TOKEN,
  USER_ALREADY_EXISTS,
  USER_REGISTERED,
  USER_DOESNT_EXIST,
  OTP_VERIFICATION_PENDING,
  OTP_SENT,
  INVALID_OTP,
  INVALID_CREDENTIALS,
  LOGGED_OUT,
  INTERNAL_ERROR,
}

registerEnumType(StatusCode, { name: "StatusCode" });

@InputType()
class RegisterInput {
  @Field()
  name: string;
  @Field()
  email: string;
  @Field()
  password: string;
  @Field()
  gender: string;
  @Field({ nullable: true })
  dob?: string;
  @Field({ nullable: true })
  phoneNumber?: string;
}

@ObjectType()
class AuthResponse {
  @Field(() => StatusCode)
  statusCode: StatusCode;
  @Field(() => String)
  message: string;
  @Field(() => User, { nullable: true })
  user?: User | null;
}

@Resolver()
export class AuthResolver {
  // Verify Token 
  @Query(() => AuthResponse)
  async verifyToken(
    @Ctx() ctx: { user: User | null; res: Response },
  ): Promise<AuthResponse> {
    try {
      if(ctx.user){
        const user = await AppDataSource.getRepository(User).findOne({where: {id: ctx.user.id}})
        return {
          statusCode: StatusCode.TOKEN_VERIFIED,
          message: "Already logged in",
          user: user
        };
      }
      else{
        return {
          statusCode: StatusCode.INVALID_TOKEN,
          message: "Token not verified",
        };
      }
    } catch (error) {
      return {
        statusCode: StatusCode.INTERNAL_ERROR,
        message: "Internal Server Error",
      };
    }
  }

  // Login User
  @Mutation(() => AuthResponse)
  async loginUser(
    @Arg("email") email: string,
    @Arg("password") password: string,
    @Ctx() ctx: { user: User | null; res: Response },
  ): Promise<AuthResponse> {
    try {
      console.log(email, password)

      const user = await AppDataSource.getRepository(User).findOne({
        where: { email },
      });
      const tempUser = await AppDataSource.getRepository(TempUser).findOne({where: {email}}) 
      if (!!tempUser) {
        return {
          statusCode: StatusCode.OTP_VERIFICATION_PENDING,
          message: "Please verify the OTP sent to your email.",
        };
      }
      
      if (user) {
        const isPasswordValid = await bcrypt.compare(password, user!.password);
        if (!isPasswordValid) {
          return {
            statusCode: StatusCode.INVALID_CREDENTIALS,
            message: "Invalid Credentials",
          };
        }
      } else {
        return {
          statusCode: StatusCode.USER_DOESNT_EXIST,
          message: "User Doesnt Exist.",
        };
      }

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, {
        expiresIn: "1d",
      });

      ctx.res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 1000 * 60 * 60 * 24,
      });

      return {
        statusCode: StatusCode.USER_REGISTERED,
        message: "success",
        user: user,
      };
    } catch (error) {
      return {
        statusCode: StatusCode.INTERNAL_ERROR,
        message: "Internal Server Error",
      };
    }
  }

  // Logout User
  @Mutation(() => AuthResponse)
  logoutUser(
    @Ctx() ctx: { user: User | null; res: Response },
  ): AuthResponse {
    try {
      ctx.res.clearCookie("token");
      return {
        statusCode: StatusCode.LOGGED_OUT,
        message: "Log Out Success"
      }
    } catch (error) {
      return {
        statusCode: StatusCode.INTERNAL_ERROR,
        message: "Internal Server Error"
      }
    }
  }

  // Register and Send OTP
  @Mutation(() => AuthResponse)
  async sendOTP(@Arg("user") user: RegisterInput): Promise<AuthResponse> {
    const { name, email, password, gender, dob, phoneNumber } = user;
    const userRepository = AppDataSource.getRepository(User);
    const tempRepo = AppDataSource.getRepository(TempUser);

    try {
      const existingUser = await userRepository.findOne({ where: { email } });
      if (existingUser) {
        return {
          statusCode: StatusCode.USER_ALREADY_EXISTS,
          message: "User already exists",
        };
      }

      const existingTempUser = await tempRepo.findOne({ where: { email } });
      if (existingTempUser) {
        return {
          statusCode: StatusCode.OTP_VERIFICATION_PENDING,
          message: "OTP already sent, please verify it.",
        };
      }

      const otp = Math.floor(1000 + Math.random() * 9000);

      const hashedPassword = await bcrypt.hash(password, 10);

      const tempUser = tempRepo.create({
        name,
        email,
        password: hashedPassword,
        gender,
        dob,
        phoneNumber,
        otp,
        otpExpiry: new Date(Date.now() + 1 * 60 * 1000),
      });

      
      const status = await sendMail(email, otp);
      
      await tempRepo.save(tempUser);
      return {
        statusCode: status ? StatusCode.OTP_SENT : StatusCode.INTERNAL_ERROR,
        message: status ? "OTP sent successfully" : "Failed to send OTP",
      };
    } catch (error) {
      console.log(error);
      return {
        statusCode: StatusCode.INTERNAL_ERROR,
        message: "Internal Error",
      };
    }
  }

  // Verify OTP
  @Mutation(() => AuthResponse)
  async verifyOTP(
    @Arg("otp", () => Number) otp: number,
    @Arg("email", () => String) email: string,
    @Ctx() ctx: { user: User | null; res: Response },
  ): Promise<AuthResponse> {
    try {
      console.log(otp, email)

      const tempRepo = AppDataSource.getRepository(TempUser);
      const verifyingUser = await tempRepo.findOne({ where: { email } });

      if (!verifyingUser) {
        return {
          statusCode: StatusCode.INVALID_OTP,
          message: "No pending registration found for this email.",
        };
      }

      console.log(verifyingUser.otp)

      const timeLeft = verifyingUser.otpExpiry.getTime() - Date.now()

      if (timeLeft < 0) {
        console.log("OTP Expired")
      }

      if (verifyingUser.otp !== otp) {
        return {
          statusCode: StatusCode.INVALID_OTP,
          message: "Invalid OTP",
        };
      }
      const userRepo = AppDataSource.getRepository(User);
      const existingUser = await userRepo.findOne({
        where: { email: verifyingUser.email },
      });
      if (existingUser) {
        return {
          statusCode: StatusCode.USER_ALREADY_EXISTS,
          message: "User already exists",
        };
      }
      const newUser = userRepo.create({
        name: verifyingUser.name,
        email: verifyingUser.email,
        password: verifyingUser.password,
        gender: verifyingUser.gender,
        dob: verifyingUser.dob,
        phoneNumber: verifyingUser.phoneNumber,
      });
      await userRepo.save(newUser);
      await AppDataSource.getRepository(TempUser).delete(verifyingUser.id);

      const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET!, {
        expiresIn: "1d",
      });

      ctx.res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 1000 * 60 * 60 * 24,
      });

      return {
        statusCode: StatusCode.USER_REGISTERED,
        message: "User registered successfully",
        user: newUser,
      };
    } catch (error) {
      console.log("Verification Error: ",error);
      return {
        statusCode: StatusCode.INTERNAL_ERROR,
        message: "Internal Server Error",
      };
    }
  }
}
