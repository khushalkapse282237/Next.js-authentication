import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function getDataFromToken(req:NextRequest){
    try {
        const token = req.cookies.get("token")?.value || "";
        const decodedToken:any = jwt.verify(token,process.env.TOKEN_SECRET!);
        return decodedToken.id;
    }catch(e){
        console.log(e);
        throw new Error(e as string);
    }
}