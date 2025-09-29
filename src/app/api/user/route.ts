import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const response = await fetch(
      "http://comicsinternet.org:8000/api/method/frappe.auth.get_logged_user",
      {
        headers: {
          Accept: "application/json",
          Cookie: request.headers.get("cookie") || "",
        },
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error: any) {
    console.error("User check proxy error:", error);
    return NextResponse.json({ message: "Proxy error" }, { status: 500 });
  }
}
