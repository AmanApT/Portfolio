import type { Metadata } from "next";
import CredHill from "@/components/site/CredHill";
import Education from "@/components/site/Education";
import Experience from "@/components/site/Experience";
import Hero from "@/components/site/Hero";
import Projects from "@/components/site/Projects";
import Skills from "@/components/site/Skills";
import { SITE } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: "Senior Software Engineer",
  worksFor: { "@type": "Organization", name: "Nuvoretail", url: "https://www.nuvoretail.com" },
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "United College of Engineering and Research" },
  sameAs: [SITE.github, SITE.linkedin, SITE.twitter],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON).replace(/</g, "\\u003c") }} />
      <Hero />
      <Experience />
      <CredHill />
      <Projects />
      <Skills />
      <Education />
    </>
  );
}
