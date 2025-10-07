import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // Forward the cookie to Express
  const res = await fetch("http://localhost:5000/api/profile", {
    headers: { cookie: (request.headers.get("cookie") || "") },
  });

  const body = await res.text();
  return new NextResponse(body, { status: res.status, headers: { "Content-Type": "application/json" } });
}
