"use client";

import { useMemo, useState } from "react";
import { complexFeatures, featureFilters } from "@/lib/content";
import { ExternalLinks } from "@/components/external-links";
import { Reveal } from "@/components/reveal";

export function Features() {
  const [filter, setFilter] = useState<(typeof featureFilters)[number]>("All");
  const [activeId, setActiveId] = useState<string>(complexFeatures[0].id);

  const visible = useMemo(
    () =>
      filter === "All"
        ? complexFeatures
        : complexFeatures.filter((feature) => feature.category === filter),
    [filter],
  );

  const active =
    visible.find((feature) => feature.id === activeId) ?? visible[0] ?? complexFeatures[0];

  return (
    <section className="section muted-bg" id="features">
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Complex product features</p>
              <h2>
                Systems behind
                <br />
                <em>the interface.</em>
              </h2>
            </div>
            <p className="muted">
              Selected features from production work: AI assistants, tenant-aware
              platforms, payments, automation, and performance improvements.
            </p>
          </div>
        </Reveal>

        <div className="filter-row" role="tablist" aria-label="Filter features">
          {featureFilters.map((item) => (
            <button
              key={item}
              className={`filter-chip ${filter === item ? "is-active" : ""}`}
              type="button"
              role="tab"
              aria-selected={filter === item}
              onClick={() => {
                setFilter(item);
                const next =
                  item === "All"
                    ? complexFeatures[0]
                    : complexFeatures.find((feature) => feature.category === item);
                if (next) setActiveId(next.id);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="feature-layout">
          <div className="feature-list" role="listbox" aria-label="Complex features">
            {visible.map((feature) => (
              <button
                key={feature.id}
                className={`feature-item ${active.id === feature.id ? "is-active" : ""}`}
                type="button"
                role="option"
                aria-selected={active.id === feature.id}
                onClick={() => setActiveId(feature.id)}
                onMouseEnter={() => setActiveId(feature.id)}
              >
                <small>{feature.category}</small>
                <strong>{feature.title}</strong>
                <span>{feature.summary}</span>
              </button>
            ))}
          </div>

          <article className="feature-detail">
            <p className="eyebrow">{active.category}</p>
            <h3>{active.title}</h3>
            <p>{active.details}</p>
            <div className="tags">
              {active.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {"links" in active ? (
              <ExternalLinks links={active.links} className="feature-links" />
            ) : null}
          </article>
        </div>
      </div>
    </section>
  );
}
