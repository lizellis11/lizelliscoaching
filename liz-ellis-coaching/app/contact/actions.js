"use server";

import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function submitContact(_prevState, formData) {
  // Honeypot: silently return success so bots think they got through.
  if (formData.get("website")) {
    return { ok: true, message: "Thanks — I'll be in touch within two business days." };
  }

  const name = (formData.get("name") || "").toString().trim();
  const email = (formData.get("email") || "").toString().trim();
  const message = (formData.get("message") || "").toString().trim();

  if (!name || name.length > 200) {
    return { ok: false, error: "Please enter your name." };
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (!message || message.length > 5000) {
    return { ok: false, error: "Please include a message (under 5000 characters)." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    console.error("Contact form misconfigured: missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL");
    return { ok: false, error: "Something went wrong on our end. Please email me directly." };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `New contact form message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space: pre-wrap;">${escapeHtml(message)}</p>`,
    });

    if (error) {
      console.error("Resend error:", error);
      return { ok: false, error: "Couldn't send your message. Please try again." };
    }

    return { ok: true, message: "Thanks — I'll be in touch within two business days." };
  } catch (err) {
    console.error("Contact form error:", err);
    return { ok: false, error: "Couldn't send your message. Please try again." };
  }
}
