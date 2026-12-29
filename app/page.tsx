import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";
import { site } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Madurai",
    addressCountry: "IN",
  },
  url: "https://thenmozhi.dev",
  sameAs: [site.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <div className="band">
          <div className="shell band-inner">
            <b>What I bring</b>
            <span>
              Product thinking · System design · Hands-on execution · Reliable
              delivery
            </span>
          </div>
        </div>
        <Work />
        <Features />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
