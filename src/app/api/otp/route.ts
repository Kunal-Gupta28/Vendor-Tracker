import { NextResponse } from "next/server";

export async function GET() {
  // Demo workflow: the verification code is shown in the UI and accepted by POST.
  return NextResponse.json({ message: "Verification code sent", demoCode: "123456" });
}

export async function POST(req: Request) {
  try {
    const { otp } = await req.json();
    if (typeof otp !== "string" || !otp) {
      return NextResponse.json(
        { message: "OTP is required" },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(otp) || otp !== "123456") {
      return NextResponse.json(
        { message: "Invalid OTP" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { message: "OTP verified successfully" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
