import nodemailer from "nodemailer";

// Keys come from .env. Throw instead of falling back to a default value.
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} in .env`);
  return value;
}

// Sends through the business Gmail account using an app password
// (Google Account > Security > 2-Step Verification > App passwords).
// No domain needed. Swap to Resend once a domain is verified.
export async function sendEmail({
  to,
  subject,
  text,
  replyTo,
}: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const user = requireEnv("GMAIL_ADDRESS");
  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass: requireEnv("GMAIL_APP_PASSWORD") },
  });
  return transport.sendMail({
    from: `Garden Route Digital <${user}>`,
    to,
    subject,
    text,
    replyTo,
  });
}
