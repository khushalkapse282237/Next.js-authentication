import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/dbConnect/dbConnect";
import User from "@/model/userModel";
import { sendEmail } from "@/helpers/mailer";

dbConnect();

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const reqBody = await req.json();
    const { token } = reqBody;
    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: Date.now() },
    });
    console.log("VerifyUSER :",user);
    console.log("VerifyUSER :",user?.verifyTokenExpiry);
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid token",
        },
        {
          status: 400,
        }
      );
    }
    user.isVerified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;
    await user.save();
    return NextResponse.json(
      {
        success: true,
        message: "Email verified successfully",
      },
      {
        status: 200,
      }
    );
  } catch (e) {
    console.log(e);
    return NextResponse.json(
      {
        success: false,
        message: "Error in verifying email",
      },
      {
        status: 500,
      }
    );
  }
}
