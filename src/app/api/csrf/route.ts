import { NextResponse } from "next/server";
import { createCsrfToken } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function GET() {
  const csrfToken = createCsrfToken();

  const response = NextResponse.json(
    { csrfToken },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );

  response.cookies.set({
    name: "kx_csrf",
    value: csrfToken,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 2,
  });

  return response;
}
