import { NextRequest, NextResponse } from "next/server";

const OWNER = "princeekpinse97@gmail.com";

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const read = (value: unknown, max: number) =>
  typeof value === "string" && value.trim().length <= max ? value.trim() : "";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: pretend it worked, so bots do not try again.
  if (body.website) return NextResponse.json({ success: true });

  const name = read(body.name, 100).replace(/[\r\n]+/g, " ");
  const email = read(body.email, 200);
  const message = read(body.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Missing or invalid fields." }, { status: 400 });
  }

  const res = await fetch("https://api.mailzeet.com/v1/mails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.MAILZEET_API_KEY}`,
    },
    body: JSON.stringify({
      sender: { email: OWNER, name: "Portfolio — Prince Ekpinse" },
      recipients: [{ email: OWNER, name: "Prince Ekpinse" }],
      reply_to: [{ email, name }],
      subject: `Nouveau message de ${name} depuis votre portfolio`,
      html: `
        <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p><strong>Message :</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      `,
      text: `Nom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`,
    }),
  }).catch(() => null);

  if (!res?.ok) {
    console.error("Mailzeet refused the contact message", res?.status);
    return NextResponse.json({ error: "Message not sent." }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}
