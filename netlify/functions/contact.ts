import type { Handler } from "@netlify/functions";
import nodemailer from "nodemailer";

function bad(statusCode: number, message: string) {
  return {
    statusCode,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ok: false, message }),
  };
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") return bad(405, "Method not allowed");

  try {
    const data = JSON.parse(event.body ?? "{}") as {
      name?: string;
      email?: string;
      message?: string;
    };

    const name = (data.name ?? "").trim();
    const email = (data.email ?? "").trim();
    const message = (data.message ?? "").trim();

    if (!name || !email || !message) return bad(400, "Missing fields.");

    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT ?? "587");
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!to || !from || !host || !user || !pass) {
      // Backend is optional. If env vars aren't set, tell caller to use Netlify Forms.
      return bad(412, "Email is not configured. Use the Netlify form instead.");
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    return {
      statusCode: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ok: true }),
    };
  } catch {
    return bad(500, "Server error.");
  }
};
