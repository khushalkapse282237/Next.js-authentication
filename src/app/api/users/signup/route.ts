import { dbConnect } from "@/dbConnect/dbConnect";
import User from "@/model/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";
import { use } from "react";

dbConnect();

export async function POST(req:NextRequest):Promise<NextResponse>{
    try {
        const reqBody = await req.json();
        const {name, email, password} = reqBody;

        const user = await User.findOne({email});
        if(user){
            console.log("User already exists");
            return NextResponse.json({
                success: false,
                message: "User already exists",
            },{
                status: 400,
            });
        }else{
            const salt = await bcryptjs.genSalt(10);
            const hashedPassword = await bcryptjs.hash(password,salt);
            const newUser = new User({name,email,password:hashedPassword});
            const savedUser = await newUser.save();
            console.log(savedUser);


            // send verification email
            const mail = await sendEmail({email,emailType:"VERIFY",userId:savedUser._id});// savedUser._id is the id of document of mongodb from user collection where user info is stored

            return NextResponse.json({
                success: true,
                message: "Signup successful",
                savedUser,
            },{
                status: 200,
            });
        }
    }catch(e){
        console.log(e);
        return NextResponse.json({
            success: false,
            message: "Error in signup",    
        },{
            status: 500,
        });
    }
}