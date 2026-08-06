import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, helmetId, message } = body || {};

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone are required." }, { status: 400 });
    }

    // Enquiries currently only land here in the server console.
    // Wire in Resend / Nodemailer / a Google Sheets webhook / Twilio here
    // to actually receive them by email, WhatsApp, or into a CRM.
    console.log("New enquiry:", { name, phone, email, helmetId, message, receivedAt: new Date().toISOString() });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
