import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/dbConnect/dbConnect";
import User from "@/model/userModel";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

dbConnect();

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const reqBody = await req.json();
    const { email, password } = reqBody;
    //validation remaining
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        {
          status: 400,
        }
      );
    } else {
      const isPasswordCorrect = await bcryptjs.compare(password, user.password);
      if (!isPasswordCorrect) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid password",
          },
          {
            status: 400,
          }
        );
      }
      const tokenData = {
        id: user._id,
        email: user.email,
        username: user.username,
      };
      const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!,{expiresIn:"1d"});

      const response = NextResponse.json(
        {
          success: true,
          message: "Login successful",
        },
        {
          status: 200,
        }
      );
      response.cookies.set("token", token, { httpOnly: true });// by httpOnly true user can only see the cookies, user can't change the cookies from browser
      return response;
    }
  } catch (e) {
    console.log(e);
    return NextResponse.json(
      {
        success: false,
        message: "Error in login",
      },
      {
        status: 500,
      }
    );
  }
}
