import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "noreply@example.com",
    to,
    subject,
    html,
  });

  if (error) {
    return { success: false, error };
  }

  return { success: true, data };
}

export async function sendWelcomeEmail(to: string, name?: string) {
  const displayName = name ?? "there";
  return sendEmail({
    to,
    subject: "Welcome to the course platform!",
    html: `
      <h1>Welcome, ${displayName}!</h1>
      <p>Your account has been created. You can now log in and start learning.</p>
    `,
  });
}
