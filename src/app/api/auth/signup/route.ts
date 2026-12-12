import { NextResponse } from "next/server";
import { createUser, normalizeUsername } from "@/lib/users";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!username || !password) return NextResponse.json({ message: "Username and password are required." }, { status: 400 });
    if (normalizeUsername(username).length < 3 || normalizeUsername(username).length > 32) {
      return NextResponse.json({ message: "Username must be between 3 and 32 characters." }, { status: 400 });
    }
    if (password.length < 8) return NextResponse.json({ message: "Use a password with at least 8 characters." }, { status: 400 });
    if (!createUser(username, password)) return NextResponse.json({ message: "That username is already registered. Sign in or choose another." }, { status: 409 });
    return NextResponse.json({ message: "Account created. You can sign in now." }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "We couldn’t create your account. Try again." }, { status: 400 });
  }
}
