import { NextResponse } from "next/server";

export async function GET() {
  const adsTxtContent = `google.com, pub-3080380027324783, DIRECT, f08c47fec0942fa0\n`;
  return new NextResponse(adsTxtContent, {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
