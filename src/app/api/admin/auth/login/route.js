import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, isValidAdminCredentials } from "@/lib/auth";

export async function POST(request) {
  const body = await request.json();
  const username = body?.username?.trim();
  const password = body?.password;

  if (!isValidAdminCredentials(username, password)) {
    return NextResponse.json({ message: "Invalid username or password." }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "1",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}
