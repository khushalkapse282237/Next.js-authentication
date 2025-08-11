import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/dbConnect/dbConnect";
import User from "@/model/userModel";

dbConnect();

export async function GET(req:NextRequest):Promise<NextResponse>{
    try {
        const response = NextResponse.json({ // this is done to use the cookies in response
            success: true,
            message: "Logout successful",
        },{
            status: 200,
        });
        response.cookies.set("token","",{httpOnly:true,expires:new Date(0)});
        return response;
    }catch(e){
        console.log(e);
        return NextResponse.json({
            success: false,
            message: "Error in logout",
        },{
            status: 500,
        });
    }
}