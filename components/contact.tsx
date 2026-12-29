import { Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/content";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Have a product to build?</p>
          <h2>
            Let&apos;s make
            <br />
            <em>something matter.</em>
          </h2>
          <p>
            I&apos;m interested in meaningful engineering challenges, international
            remote opportunities, and teams building useful products.
          </p>
          <div className="actions">
            <a
              className="btn primary"
              href={`mailto:${site.email}?subject=Engineering%20opportunity`}
            >
              <Mail size={16} /> Email me
            </a>
            <a
              className="btn outline"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <CopyEmail />
          </div>
        </Reveal>
        <div className="contact-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>
            {site.location} · International remote opportunities
          </span>
        </div>
      </div>
    </section>
  );
}
