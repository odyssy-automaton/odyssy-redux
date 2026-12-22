import { SITE } from "@/lib/site";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  // Hidden field: people never see it, bots tend to fill it in.
  if (body?.company) return Response.json({ ok: true });
  if (email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return fail("Enter a valid email address.", 400);
  if (message.length < 6) return fail("Write a slightly longer message.", 400);
  if (message.length > 5000) return fail("Keep your message under 5,000 characters.", 400);

  const { RESEND_API_KEY, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM is not set");
    return fail(`The form isn't available right now. Email us at ${SITE.email}.`, 503);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [SITE.email],
        reply_to: email,
        subject: `Website message from ${email}`,
        text: message,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("Contact form:", err);
    return fail(`Your message didn't send. Try again, or email ${SITE.email}.`, 502);
  }
  return Response.json({ ok: true });
}
