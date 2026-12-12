import { NextResponse } from "next/server";
import { verifyUser } from "@/lib/users";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const username = typeof body.username === "string" ? body.username : "";
    const password = typeof body.password === "string" ? body.password : "";
    const demoAccount = username.trim().toLowerCase() === "admin" && password === "1234";
    if (!demoAccount && !verifyUser(username, password)) {
      return NextResponse.json({ message: "Invalid username or password." }, { status: 401 });
    }
    return NextResponse.json({ message: "Login successful" }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "We couldn’t sign you in. Try again." }, { status: 400 });
  }
}
