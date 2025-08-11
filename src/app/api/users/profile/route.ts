import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/dbConnect/dbConnect";
import User from "@/model/userModel";
import { getDataFromToken } from "@/helpers/getDataFromToken";

dbConnect();

export async function GET(req:NextRequest):Promise<NextResponse>{
    try {
        const userId = await getDataFromToken(req);
        const user = await User.findById(userId).select("-password");// -password is used to exclude the password from the response
        if(!user){
            return NextResponse.json({
                success: false,
                message: "User not found",
            },{
                status: 400,
            });
        }
        return NextResponse.json({
            success: true,
            message: "Profile fetched successfully",
            user,
        },{
            status: 200,
        });
    }catch (e){
        console.log(e);
        return NextResponse.json({
            success: false,
            message: "Error in getting profile",
        },{
            status: 500,
        });
    }
}   