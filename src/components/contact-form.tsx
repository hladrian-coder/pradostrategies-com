import { useRef, useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { contactSchema, createInquiryMailto, inquiryTypes } from "@/lib/contact";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
type Errors = Partial<Record<"name" | "company" | "email" | "inquiryType" | "message", string>>;
export function ContactForm() {
  const [errors,setErrors] = useState<Errors>({});
  const [draft,setDraft] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDraft(null);
    const form = new FormData(event.currentTarget);
    const result = contactSchema.safeParse(Object.fromEntries(form.entries()));
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "company" || key === "email" || key === "inquiryType" || key === "message") next[key] ??= issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    const href = createInquiryMailto(result.data);
    setDraft(href);
    window.location.href = href;
  }
  const fieldClass = "rounded-none border-0 border-b border-border shadow-none px-0 py-3 h-auto text-[16px] md:text-[16px]";
  const labelClass = "font-mono text-[11px] uppercase text-muted-foreground";
  function error(key: keyof Errors) { return errors[key] ? <p id={`${key}-error`} className="mt-2 text-sm text-destructive">{errors[key]}</p> : null; }
  return <form ref={formRef} onSubmit={submit} noValidate className="space-y-7" onChange={() => { if (draft) setDraft(null); }}>
    <div className="grid sm:grid-cols-2 gap-7">
      <div><Label htmlFor="contact-name" className={labelClass}>Name</Label><Input id="contact-name" name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={fieldClass} />{error("name")}</div>
      <div><Label htmlFor="contact-company" className={labelClass}>Company <span className="normal-case">(optional)</span></Label><Input id="contact-company" name="company" autoComplete="organization" className={fieldClass} /></div>
    </div>
    <div><Label htmlFor="contact-email" className={labelClass}>Email</Label><Input id="contact-email" name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={fieldClass} />{error("email")}</div>
    <div><Label htmlFor="contact-type" className={labelClass}>Inquiry Type</Label><select id="contact-type" name="inquiryType" defaultValue="" required aria-invalid={Boolean(errors.inquiryType)} aria-describedby={errors.inquiryType ? "inquiryType-error" : undefined} className="w-full border-b border-border bg-background text-foreground py-3 text-[16px] focus:outline-accent"><option value="" disabled>Select an inquiry type</option>{inquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>{error("inquiryType")}</div>
    <div><Label htmlFor="contact-message" className={labelClass}>Message</Label><Textarea id="contact-message" name="message" rows={5} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className={fieldClass} />{error("message")}</div>
    <p className="text-sm text-muted-foreground">This inquiry opens a draft in your email app. You must send the email there; this website does not deliver or store submissions.</p>
    <Button type="submit" size="lg"><Mail />Prepare email inquiry</Button>
    {draft && <div role="status" className="border-t border-border pt-5 text-[16px]"><p>Your inquiry is ready for your email app. It has not been sent.</p><a href={draft} className="mt-3 inline-block text-accent underline underline-offset-4">Open email draft again</a><p className="mt-3 text-sm text-muted-foreground">If no email app opens, send your inquiry directly to <a href={`mailto:${site.email}`} className="text-accent underline">{site.email}</a>.</p></div>}
  </form>;
}
