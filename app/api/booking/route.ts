import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const date = String(body.date ?? "").trim();
    const time = String(body.time ?? "").trim();
    const timezone = String(body.timezone ?? "Asia/Calcutta").trim();

    if (!name || !EMAIL_REGEX.test(email) || !date || !time) {
      return NextResponse.json(
        { error: "Please provide your name, valid email, date, and time slot." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        bookingId: `lasya-call-${Date.now()}`,
        date,
        time,
        timezone,
        message: "Meeting slot requested. We will confirm by email shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid booking payload." },
      { status: 400 }
    );
  }
}
