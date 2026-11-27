import { z } from "zod";
import { site } from "@/content/site";
export const inquiryTypes = ["Domain Acquisition", "Licensing", "Strategic Partnership", "Portfolio Inquiry", "General Inquiry"] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  company: z.string().trim(),
  email: z.string().trim().email("Please enter a valid email address."),
  inquiryType: z.enum(inquiryTypes, { error: "Please select an inquiry type." }),
  message: z.string().trim().min(1, "Please enter your message."),
});
export type ContactInput = z.infer<typeof contactSchema>;
export function createInquiryMailto(input: ContactInput) {
  const data = contactSchema.parse(input);
  const subject = `${data.inquiryType} — Prado Strategies`;
  const body = [`Name: ${data.name}`, `Company: ${data.company}`, `Email: ${data.email}`, `Inquiry Type: ${data.inquiryType}`, "", data.message].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
