import dbConnect from "@/lib/dbConnect";
import User from "@/models/user.model";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
  await dbConnect();
  console.log("first phase");
  const { username, email, password } = await request.json();
  try {
    const existingUserByUsername = await User.findOne({ username });
    if (existingUserByUsername && existingUserByUsername.isverified) {
      return NextResponse.json(
        {
          success: false,
          message: "User already exists with this username ",
        },
        { status: 400 }
      );
    }
    console.log("second phase");
    const existingUserByEmail = await User.findOne({ email });
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();
    console.log("second phase one");

    if (existingUserByEmail) {
      if (existingUserByEmail.isverified) {
        return NextResponse.json(
          {
            success: false,
            message: "User already exists with this email ",
          },
          { status: 400 }
        );
      } else {
        console.log("second phase two");

        const hashedPassword = await bcrypt.hash(password, 10);
        existingUserByEmail.password = hashedPassword;
        existingUserByEmail.verifyCode = verifyCode;
        existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000);
        await existingUserByEmail.save();
        console.log("third phase");
      }
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1);
      const newUser = new User({
        username,
        email,
        password: hashedPassword,
        verifyCode,
        verifyCodeExpiry: expiryDate,
        isverified: false,
      });
      await newUser.save();
      console.log("forth phase");

    }
    return NextResponse.json(
      {
        success: true,
        message: "User successfylly regisetered",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error registering user:", error);
    return NextResponse.json(
      { success: false, message: "Error registering user" },
      { status: 500 }
    );
  }
}
