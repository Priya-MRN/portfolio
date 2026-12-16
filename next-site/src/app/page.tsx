import { SiteFooter, SiteHeader } from "@/components/layout/site-header";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Approach, Experience, Expertise, OpenSource } from "@/components/sections/profile-sections";
import { Work } from "@/components/sections/work";
import { person, social } from "@/content/profile";
import { siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: "Software Engineer",
  url: siteUrl,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Puducherry", addressCountry: "IN" },
  sameAs: [social.github.href, social.linkedin.href, social.hackerrank.href],
  knowsAbout: ["PHP", "Laravel", "Node.js", "MySQL", "REST APIs", "CI/CD", "Subscription billing"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Work />
        <Expertise />
        <Experience />
        <Approach />
        <OpenSource />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
