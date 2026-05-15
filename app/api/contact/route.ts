import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema, intentLabels } from "@/lib/contact-schema";
import { site } from "@/lib/site";

export const runtime = "nodejs";

/**
 * Contact-form endpoint.
 *
 * Reads RESEND_API_KEY from .env.local. If missing, returns 503 with a clear
 * "service not configured" message so the form can fall back to direct phone /
 * email outreach. We never silently drop submissions.
 *
 * Sends to both founder addresses listed in site.contact.emails.
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not parse request body" },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        issues: parsed.error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot — silently accept and discard (so bots don't get feedback).
  if (data.website) {
    return NextResponse.json({ ok: true, queued: false }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The email service is not yet configured on this server. Please reach out by phone or email directly — both are listed on the contact page.",
        code: "RESEND_NOT_CONFIGURED",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const from =
    process.env.RESEND_FROM_EMAIL ?? "SVANT website <noreply@svantindia.org.in>";

  const subject = `[SVANT contact] ${intentLabels[data.intent]} — ${data.name}`;
  const lines = [
    `From: ${data.name} <${data.email}>`,
    data.organisation ? `Org: ${data.organisation}` : null,
    data.phone ? `Phone: ${data.phone}` : null,
    `Intent: ${intentLabels[data.intent]}`,
    "",
    data.message,
  ].filter((l): l is string => l !== null);

  try {
    const result = await resend.emails.send({
      from,
      to: site.contact.emails as unknown as string[],
      replyTo: data.email,
      subject,
      text: lines.join("\n"),
    });
    if (result.error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We hit an issue sending your message. Please email or call directly — both listed on the contact page.",
          code: "RESEND_SEND_ERROR",
        },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true, queued: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unexpected error sending your message. Please email or call directly — both listed on the contact page.",
        code: "RESEND_EXCEPTION",
      },
      { status: 502 },
    );
  }
}
