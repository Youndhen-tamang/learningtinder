import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";
import formidable from "formidable";



export default async function handler(request:NextApiRequest, res: NextApiResponse){
  if(request.method !== "POST"){
    return NextResponse.json({success:false,},{status:405})
  }

  const form =  formidable({})

}