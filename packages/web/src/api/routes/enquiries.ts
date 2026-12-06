import { z } from "zod";
import { base } from "../__core/app";
import { sendEmail } from "../services/email";

// Where enquiries go. Fixed on the server, never taken from the request.
const NOTIFY_EMAIL = "g.routedigital@gmail.com";

const enquiryInput = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  business: z.string().trim().max(160).optional().default(""),
  package: z.string().trim().max(80).optional().default(""),
  project: z.string().trim().min(1).max(4000),
});

export const enquiries = {
  // Enquiries are emailed only. Nothing is stored on the server.
  // If the send fails the error is returned so the visitor can retry.
  submit: base.input(enquiryInput).handler(async ({ input }) => {
    await sendEmail({
      to: NOTIFY_EMAIL,
      subject: `New enquiry from ${input.name}`,
      replyTo: input.email,
      text: [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Business: ${input.business || "-"}`,
        `Interested in: ${input.package || "Not sure yet"}`,
        "",
        input.project,
      ].join("\n"),
    });

    return { success: true };
  }),
};
