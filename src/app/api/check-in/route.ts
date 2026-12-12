import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const photo = formData.get("photo");
    const lat = formData.get("lat");
    const lng = formData.get("lng");

    if (!(photo instanceof File) || !photo.type.startsWith("image/") || photo.size === 0 || photo.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { message: "Choose an image smaller than 10 MB." },
        { status: 400 }
      );
    }
    const latitude = typeof lat === "string" ? Number(lat) : NaN;
    const longitude = typeof lng === "string" ? Number(lng) : NaN;
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      return NextResponse.json({ message: "A valid location is required." }, { status: 400 });
    }

    // The demo acknowledges the upload without logging the photo or precise location.
    return NextResponse.json(
      { message: "Check-in successful" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
