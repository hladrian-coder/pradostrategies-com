import { z } from "zod";
export const inquiryTypes = [
  "Domain Acquisition",
  "Licensing",
  "Strategic Partnership",
  "Portfolio Inquiry",
  "General Inquiry",
  "Travel Guidance",
  "Investor or Company Briefing",
  "General Advisory",
] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  company: z.string().trim().optional(),
  email: z.string().trim().email("Please enter a valid email address."),
  inquiryType: z.enum(inquiryTypes, { error: "Please select an inquiry type." }),
  budgetRange: z.string().trim().optional(),
  asset: z.string().trim().optional(),
  message: z.string().trim().min(1, "Please enter your message."),
});
export type ContactInput = z.infer<typeof contactSchema>;

// Submits to /contact.php, a self-hosted PHP mail() endpoint (see public/contact.php),
// served from the same origin as the site on Hostinger's PHP-capable hosting.
const CONTACT_ENDPOINT = "/contact.php";

export async function submitInquiry(input: ContactInput): Promise<void> {
  const data = contactSchema.parse(input);
  const body = new FormData();
  body.set("name", data.name);
  if (data.company) body.set("company", data.company);
  body.set("email", data.email);
  body.set("inquiryType", data.inquiryType);
  if (data.budgetRange) body.set("budgetRange", data.budgetRange);
  if (data.asset) body.set("asset", data.asset);
  body.set("message", data.message);
  const response = await fetch(CONTACT_ENDPOINT, { method: "POST", body });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) {
    throw new Error(result?.message || "Submission failed.");
  }
}
