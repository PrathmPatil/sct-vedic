import { NextResponse } from "next/server";

/**
 * Lead capture endpoint (dealer applications, contact form, farm visit requests).
 * For the demo it validates and logs. In production, persist to MySQL / CRM and
 * trigger a WhatsApp/email notification to the SCT Vedic team.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone } = body ?? {};

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
    }

    // TODO: persist to database / forward to CRM / send WhatsApp notification.
    console.log("[lead]", JSON.stringify(body));

    return NextResponse.json({ ok: true, message: "Thank you! Our team will contact you soon." });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
