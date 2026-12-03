import { NextResponse } from "next/server";
import { ensureAdminApi } from "@/lib/auth";

export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 32 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request) {
  const session = await ensureAdminApi(request);
  if (!session) {
    return NextResponse.json({ error: "Authentication or CSRF validation failed." }, { status: 401 });
  }

  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Image upload is not configured." }, { status: 503 });
  }

  let file;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return NextResponse.json({ error: "A valid multipart image upload is required." }, { status: 400 });
  }

  if (!(file instanceof File) || !ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: "Only JPEG, PNG, and WebP images are allowed." }, { status: 400 });
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "Image size must be 32 MB or less." }, { status: 413 });
  }

  try {
    const base64Image = Buffer.from(await file.arrayBuffer()).toString("base64");
    const body = new URLSearchParams();
    body.set("image", base64Image);
    if (file.name) {
      body.set("name", file.name.replace(/\.[^.]+$/, ""));
    }

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body,
      }
    );

    const rawText = await response.text();
    let result = null;
    try {
      result = JSON.parse(rawText);
    } catch {
      console.error(
        `ImgBB returned non-JSON response (HTTP ${response.status}):`,
        rawText.slice(0, 300)
      );
      return NextResponse.json(
        { error: `Image host returned an invalid response (HTTP ${response.status}).` },
        { status: 502 }
      );
    }

    if (!response.ok || !result?.success || !result?.data?.url) {
      console.error("ImgBB upload failed:", result?.error || response.status);
      return NextResponse.json(
        { error: result?.error?.message || "Image upload failed." },
        { status: 502 }
      );
    }
    return NextResponse.json({ url: result.data.url });
  } catch (error) {
    console.error("POST /api/upload failed:", error);
    return NextResponse.json({ error: "Image upload service is unavailable." }, { status: 502 });
  }
}
