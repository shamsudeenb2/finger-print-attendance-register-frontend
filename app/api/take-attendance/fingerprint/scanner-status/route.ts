import { NextResponse } from "next/server";

const SERVICE_AGENT_BASE_URL = "http://localhost:5012/api/Fingerprint";

export async function GET() {
  console.log("message get here")
  try {
    const res = await fetch(`${SERVICE_AGENT_BASE_URL}/status`, {
      cache: "no-store",
    });

    

    const data = await res.json();
    console.log("status data", data)

    if (res.ok) {
      return NextResponse.json({ connected: data.connected }, { status: 200 });
    }

    
    return NextResponse.json({ connected: data.connected }, { status: 500 });
  } catch (error) {
    return NextResponse.json({ connected: false }, { status: 404 });
  }
}
