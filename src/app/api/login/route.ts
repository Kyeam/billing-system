import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log("Proxying login request to Frappe...");

    const response = await fetch(
      "http://comicsinternet.org:8000/api/method/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();

    console.log("Frappe response status:", response.status);
    console.log("Frappe response data:", data);

    // Create the response
    const nextResponse = NextResponse.json(data, {
      status: response.status,
    });

    // Forward cookies if present
    const setCookieHeader = response.headers.get("set-cookie");
    if (setCookieHeader) {
      nextResponse.headers.set("Set-Cookie", setCookieHeader);
    }

    return nextResponse;
  } catch (error: any) {
    console.error("Login proxy error:", error);
    return NextResponse.json(
      {
        message: "Proxy error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
