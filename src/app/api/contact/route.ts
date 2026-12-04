import { NextResponse } from "next/server";
import { wordpressUrl } from "@/lib/wordpress/client";
import { trustedClientHeaders } from "@/lib/wordpress/forwarding";

/**
 * Forwards a Contact Form 7 submission (any form, including file uploads) to the CF7 REST feedback endpoint.
 * The form markup comes from WordPress, so it already carries _wpcf7, _wpcf7_unit_tag and the other hidden fields.
 * CF7 then validates, mails, stores the CF7 DB entry and runs the theme hooks exactly as on WordPress.
 */
export async function POST(request: Request) {
  let incoming: FormData;
  try {
    incoming = await request.formData();
  } catch {
    return NextResponse.json({ status: "validation_failed", message: "The form could not be read." }, { status: 400 });
  }

  const formId = Number(incoming.get("_wpcf7"));
  if (!Number.isInteger(formId) || formId <= 0) {
    return NextResponse.json({ status: "validation_failed", message: "Unknown form." }, { status: 400 });
  }

  const headers: Record<string, string> = { ...trustedClientHeaders(request) };
  const userAgent = request.headers.get("user-agent");
  const referer = request.headers.get("referer");
  if (userAgent) headers["user-agent"] = userAgent;
  if (referer) headers.referer = referer;

  try {
    const upstream = await fetch(`${wordpressUrl}/wp-json/contact-form-7/v1/contact-forms/${formId}/feedback`, {
      method: "POST",
      headers,
      body: incoming,
      cache: "no-store",
    });
    const result = await upstream.json();
    return NextResponse.json(result, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { status: "mail_failed", message: "There was an error trying to send your message. Please try again later." },
      { status: 502 },
    );
  }
}
