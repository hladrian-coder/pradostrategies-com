import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageLayout } from "@/components/site-chrome";
import { site } from "@/content/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms of Use | Prado Strategies", "Terms governing use of the Prado Strategies website and the digital asset portfolio it describes.", "/terms", [
    { "@context": "https://schema.org", "@type": "WebPage", name: "Terms of Use", url: `${site.origin}/terms` },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Terms of Use", path: "/terms" }]),
  ]),
  component: TermsPage,
});

const sections = [
  {
    title: "Acceptance of Terms",
    body: "By accessing or using this website, you agree to these Terms of Use. If you do not agree, do not use the website.",
  },
  {
    title: "Informational Purpose",
    body: "This website describes a privately held portfolio of digital assets and is provided for general informational purposes only. Nothing on this website constitutes investment, legal, tax or professional advice, an offer to sell, or a solicitation of an offer to buy any asset, security or interest.",
  },
  {
    title: "No Affiliation or Endorsement",
    body: site.disclaimer,
  },
  {
    title: "No Warranty",
    body: "This website and its content are provided \"as is\" and \"as available\" without warranties of any kind, express or implied, including as to accuracy, completeness, or fitness for a particular purpose. Prado Strategies does not guarantee that any described asset, category or future development will be available, completed or realized.",
  },
  {
    title: "Intellectual Property",
    body: "The Prado Strategies name, logo, and the text, graphics and other content on this website, except where otherwise noted, are the property of Prado Strategies and may not be copied, reproduced or distributed without prior written permission.",
  },
  {
    title: "Limitation of Liability",
    body: "To the fullest extent permitted by applicable law, Prado Strategies shall not be liable for any direct, indirect, incidental or consequential damages arising from your use of, or inability to use, this website.",
  },
  {
    title: "Inquiries",
    body: "Submitting an inquiry through this website does not create any contractual, fiduciary or confidential relationship. Any proposed acquisition, license or partnership is subject to mutual written agreement.",
  },
  {
    title: "Governing Law",
    body: "These Terms of Use are governed by the laws of the State of Florida and applicable United States federal law, without regard to conflict-of-laws principles.",
  },
  {
    title: "Changes to These Terms",
    body: "Prado Strategies may update these Terms of Use from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised terms.",
  },
  {
    title: "Contact",
    body: `Questions about these Terms of Use may be directed to ${site.email}.`,
  },
];

function TermsPage() {
  return (
    <PageLayout>
      <PageHeader eyebrow="Legal" title="Terms of Use" intro="Last updated December 25, 2026." />
      <section className="border-b border-border">
        <div className="site-container py-12 md:py-16 measure space-y-10 text-[17px] text-muted-foreground leading-relaxed">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-serif text-[24px] text-foreground">{section.title}</h2>
              <p className="mt-3">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
