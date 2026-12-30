import { ArrowUpRight } from "lucide-react";
import { principles, site } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section className="section" id="about">
      <div className="shell split">
        <Reveal>
          <p className="eyebrow">A little about me</p>
          <h2>
            Technical depth.
            <br />
            <em>Product perspective.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="about">
            <p className="lead">
              I&apos;m {site.shortName}, a software engineer with {site.years} years
              of experience building and evolving web products.
            </p>
            <p>
              My work spans frontend experiences, backend services, data systems,
              cloud infrastructure, and applied AI. I enjoy turning complex
              requirements into maintainable systems, making thoughtful
              engineering trade-offs, and staying close to the code.
            </p>
            <p>
              I have worked with product teams across SaaS platforms, marketing
              operations products, decision-science applications, and AI-enabled
              workflows. I value clear communication, pragmatic architecture, and
              reliable delivery.
            </p>
            <a
              className="link"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="shell principles">
        {principles.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06}>
            <article>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
