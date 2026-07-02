import { Resend } from "resend";

// Lead notifications for the JT Homes consultation form.
// LAUNCH: sends the full lead by email via Resend.
// LATER:  uncomment the Twilio block to also receive a text message.

export const runtime = "nodejs";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: if the hidden "company" field is filled, it's a bot. Pretend success.
  if (data.company) return Response.json({ ok: true });

  const {
    name = "",
    phone = "",
    email = "",
    service = "",
    location = "",
    budget = "",
    timeline = "",
    message = "",
  } = data;

  // Server-side validation of required fields (message is optional).
  if (!name || !phone || !email || !service || !location) {
    return Response.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }

  const TO = process.env.CONTACT_TO_EMAIL || "jthomeswa@gmail.com";
  const FROM = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  const subject = `New Consultation Request — ${name} (${service})`;
  const html = `
    <h2 style="font-family:Georgia,serif;color:#16243B;">New Consultation Request</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;color:#16243B;border-collapse:collapse;">
      <tr><td style="padding:4px 12px 4px 0;"><b>Name</b></td><td>${esc(name)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;"><b>Phone</b></td><td>${esc(phone)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;"><b>Email</b></td><td>${esc(email)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;"><b>Service Needed</b></td><td>${esc(service)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;"><b>City / Location</b></td><td>${esc(location)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;"><b>Budget Range</b></td><td>${esc(budget) || "—"}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;"><b>Timeline</b></td><td>${esc(timeline) || "—"}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;vertical-align:top;"><b>Message</b></td><td>${esc(message).replace(/\n/g, "<br>")}</td></tr>
    </table>
  `;

  try {
    // --- EMAIL (Resend) ---------------------------------------------
    if (!process.env.RESEND_API_KEY) {
      // Helps during local setup before the key is added.
      console.error("RESEND_API_KEY is not set.");
      return Response.json({ ok: false, error: "Email not configured." }, { status: 500 });
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: `JT Homes Website <${FROM}>`,
      to: [TO],
      replyTo: email,
      subject,
      html,
    });

    // --- TEXT MESSAGE (Twilio) — OPTIONAL, ADD LATER ----------------
    // To enable SMS alerts, install twilio (`npm i twilio`), set the env
    // vars below, and uncomment this block. No other changes needed.
    //
    //   TWILIO_ACCOUNT_SID   -> your Account SID  (console.twilio.com)
    //   TWILIO_AUTH_TOKEN    -> your Auth Token   (console.twilio.com)
    //   TWILIO_FROM_NUMBER   -> your Twilio phone number, e.g. +12065551234
    //   TWILIO_TO_NUMBER     -> the mobile number that should receive texts
    //
    // if (
    //   process.env.TWILIO_ACCOUNT_SID &&
    //   process.env.TWILIO_AUTH_TOKEN &&
    //   process.env.TWILIO_FROM_NUMBER &&
    //   process.env.TWILIO_TO_NUMBER
    // ) {
    //   const twilio = (await import("twilio")).default(
    //     process.env.TWILIO_ACCOUNT_SID,
    //     process.env.TWILIO_AUTH_TOKEN
    //   );
    //   await twilio.messages.create({
    //     from: process.env.TWILIO_FROM_NUMBER,
    //     to: process.env.TWILIO_TO_NUMBER,
    //     body: `New JT Homes lead: ${name}, ${phone} — ${service} (${location})`,
    //   });
    // }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return Response.json({ ok: false, error: "Send failed." }, { status: 500 });
  }
}
