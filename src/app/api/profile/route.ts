import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/options";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/user.model";

export async function GET(request: Request) {
  const session = getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  await dbConnect();
  const resolvedSession = await session;
  if (
    !resolvedSession ||
    !resolvedSession.user ||
    !resolvedSession.user.email
  ) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }
  const user = await User.findOne({ email: resolvedSession.user.email }).select(
    "-password -verifyCode -verifyCodeExpiry"
  );
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  const session = getServerSession(authOptions);
  const resolvedSession = await session;
  if (
    !resolvedSession ||
    !resolvedSession.user ||
    !resolvedSession.user.email
  ) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { skillsOffered, skillsNeeded, bio, location, username } =
    await request.json();
  try {
    const updateUser = await User.findOneAndUpdate(
      { email: resolvedSession.user?.email },
      { skillsOffered, skillsNeeded, location, bio, username },
      {
        new: true,
        runValidators: true,
        select: "-password -verifyCode -verifyCodeExpiry",
      }
    );

    return NextResponse.json({ success: true, user: updateUser });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ success: false, error: error }, { status: 400 });
  }
}
