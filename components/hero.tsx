"use client";

import { useRef, type MouseEvent } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/content";

export function Hero() {
  const artRef = useRef<HTMLDivElement>(null);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const node = artRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    node.style.setProperty("--mx", `${x}%`);
    node.style.setProperty("--my", `${y}%`);
  }

  return (
    <section className="shell hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <i />
          Open to senior, lead, and international remote roles
        </p>
        <p className="kicker">
          {site.role} · {site.location}
        </p>
        <h1>
          Hi, I&apos;m {site.shortName}.
          <span> I engineer products</span>
          <em> that hold up in production.</em>
        </h1>
        <p className="intro">
          I build scalable SaaS platforms, dependable backend systems, and
          AI-powered applications — from architecture through production.
        </p>
        <div className="actions">
          <a className="btn primary" href="#work">
            Explore my work <ArrowDownRight size={16} />
          </a>
          <a className="link" href="#features">
            See complex features <ArrowUpRight size={15} />
          </a>
        </div>
        <dl className="hero-stats">
          <div>
            <dt>{site.years}</dt>
            <dd>Years in software</dd>
          </div>
          <div>
            <dt>Lead</dt>
            <dd>Hands-on technical leadership</dd>
          </div>
          <div>
            <dt>Full stack</dt>
            <dd>Backend, product, and AI</dd>
          </div>
        </dl>
      </div>

      <div
        className="art"
        ref={artRef}
        onMouseMove={handleMove}
        aria-hidden="true"
      >
        <div className="art-glow" />
        <div className="ring r1" />
        <div className="ring r2" />
        <div className="ring r3" />
        <div className="core">
          {site.initials}
          <small>BUILD / SHIP / IMPROVE</small>
        </div>
        <a className="float f1" href="#work">
          Engineering
        </a>
        <a className="float f2" href="#features">
          AI assistant
        </a>
        <a className="float f3" href="#features">
          Scalable systems
        </a>
        <small className="art-note">
          CURIOUS BY DESIGN
          <br />
          BUILT FOR REAL-WORLD USE
        </small>
      </div>
    </section>
  );
}
