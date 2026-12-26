import { useRef, useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { contactSchema, inquiryTypes, submitInquiry } from "@/lib/contact";
import { assets } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
type Errors = Partial<Record<"name" | "company" | "email" | "inquiryType" | "budgetRange" | "asset" | "message", string>>;
const budgetRanges = ["Under $10,000", "$10,000 – $25,000", "$25,000 – $50,000", "$50,000 – $100,000", "$100,000+", "Prefer to discuss"];
const assetOptions = assets.filter((asset) => asset.category !== "corporate-brand");
export function ContactForm() {
  const [errors,setErrors] = useState<Errors>({});
  const [status,setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get("botcheck")) return; // honeypot: silently drop
    const result = contactSchema.safeParse(Object.fromEntries(form.entries()));
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "company" || key === "email" || key === "inquiryType" || key === "budgetRange" || key === "asset" || key === "message") next[key] ??= issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await submitInquiry(result.data);
      setStatus("sent");
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }
  const fieldClass = "rounded-none border-0 border-b border-border shadow-none px-0 py-3 h-auto text-[16px] md:text-[16px]";
  const labelClass = "font-mono text-[11px] uppercase text-muted-foreground";
  const sending = status === "sending";
  function error(key: keyof Errors) { return errors[key] ? <p id={`${key}-error`} className="mt-2 text-sm text-destructive">{errors[key]}</p> : null; }
  return <form ref={formRef} onSubmit={submit} noValidate className="space-y-7" onChange={() => { if (status === "sent" || status === "error") setStatus("idle"); }}>
    <input type="checkbox" name="botcheck" className="hidden" style={{display: "none"}} tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="grid sm:grid-cols-2 gap-7">
      <div><Label htmlFor="contact-name" className={labelClass}>Name</Label><Input id="contact-name" name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={fieldClass} />{error("name")}</div>
      <div><Label htmlFor="contact-company" className={labelClass}>Company <span className="normal-case">(optional)</span></Label><Input id="contact-company" name="company" autoComplete="organization" className={fieldClass} /></div>
    </div>
    <div><Label htmlFor="contact-email" className={labelClass}>Email</Label><Input id="contact-email" name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={fieldClass} />{error("email")}</div>
    <div><Label htmlFor="contact-type" className={labelClass}>Inquiry Type</Label><select id="contact-type" name="inquiryType" defaultValue="" required aria-invalid={Boolean(errors.inquiryType)} aria-describedby={errors.inquiryType ? "inquiryType-error" : undefined} className="w-full border-b border-border bg-background text-foreground py-3 text-[16px] focus:outline-accent"><option value="" disabled>Select an inquiry type</option>{inquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>{error("inquiryType")}</div>
    <div><Label htmlFor="contact-budget" className={labelClass}>Budget Range <span className="normal-case">(optional)</span></Label><select id="contact-budget" name="budgetRange" defaultValue="" className="w-full border-b border-border bg-background text-foreground py-3 text-[16px] focus:outline-accent"><option value="">Select a budget range</option>{budgetRanges.map((range) => <option key={range} value={range}>{range}</option>)}</select></div>
    <div><Label htmlFor="contact-asset" className={labelClass}>Digital Asset or Sector <span className="normal-case">(optional)</span></Label><select id="contact-asset" name="asset" defaultValue="" className="w-full border-b border-border bg-background text-foreground py-3 text-[16px] focus:outline-accent"><option value="">Select a digital asset or sector</option>{assetOptions.map((asset) => <option key={asset.domain} value={asset.domain}>{asset.domain}</option>)}</select></div>
    <div><Label htmlFor="contact-message" className={labelClass}>Message</Label><Textarea id="contact-message" name="message" rows={5} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className={fieldClass} />{error("message")}</div>
    <p className="text-sm text-muted-foreground">Your inquiry is sent securely through our form provider.</p>
    <Button type="submit" size="lg" disabled={sending}><Mail />{sending ? "Sending…" : "Send Inquiry"}</Button>
    {status === "sent" && <div role="status" className="border-t border-border pt-5 text-[16px]"><p>Thank you. Your inquiry has been sent.</p></div>}
    {status === "error" && <div role="alert" className="border-t border-border pt-5 text-[16px] text-destructive"><p>Something went wrong. Please email contact@pradostrategies.com.</p></div>}
  </form>;
}
