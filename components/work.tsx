"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  CalendarClock,
  Cloud,
  Database,
  Gift,
  Workflow,
} from "lucide-react";
import { earlierWork, projects, workFilters } from "@/lib/content";
import { ExternalLinks } from "@/components/external-links";
import { Reveal } from "@/components/reveal";

const icons = {
  "ai-assistant": BrainCircuit,
  "ad-scheduler": CalendarClock,
  reporting: BarChart3,
  saas: Database,
  twined: Workflow,
  give2give: Gift,
  billing: Cloud,
} as const;

export function Work() {
  const [filter, setFilter] = useState<(typeof workFilters)[number]>("All");
  const [openId, setOpenId] = useState<string>(projects[0].id);

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.filter === filter),
    [filter],
  );

  return (
    <section className="shell section" id="work">
      <Reveal>
        <div className="section-head">
          <div>
            <p className="eyebrow">Selected engineering work</p>
            <h2>
              Built across
              <br />
              <em>the stack.</em>
            </h2>
          </div>
          <p className="muted">
            Selected product and platform work. Professional work is presented as
            anonymised case studies; confidential code and data are not published.
          </p>
        </div>
      </Reveal>

      <div className="filter-row" role="tablist" aria-label="Filter work">
        {workFilters.map((item) => (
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
                    ? projects[0]
                    : projects.find((project) => project.filter === item);
                if (next) setOpenId(next.id);
              }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="projects">
        {visible.map((project, index) => {
          const Icon = icons[project.id];
          const open = openId === project.id;

          return (
            <Reveal key={project.id} delay={index * 0.05}>
              <article
                className={`project ${open ? "is-open" : ""}`}
                onMouseEnter={() => setOpenId(project.id)}
              >
                <div className="project-top">
                  <span>
                    {project.number} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <b>{project.type}</b>
                </div>
                <div className="project-icon">
                  <Icon size={22} />
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {"links" in project ? (
                  <ExternalLinks links={project.links} className="project-links" />
                ) : null}
                <button
                  className="project-toggle"
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? "" : project.id)}
                >
                  {open ? "Hide case study" : "Read case study"}
                  <ArrowUpRight size={14} />
                </button>
                {open ? (
                  <div className="case-study">
                    <div>
                      <small>Problem</small>
                      <p>{project.problem}</p>
                    </div>
                    <div>
                      <small>Approach</small>
                      <p>{project.approach}</p>
                    </div>
                    <div>
                      <small>Outcome</small>
                      <p>{project.outcome}</p>
                    </div>
                  </div>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="earlier-work">
          <p className="eyebrow">Earlier product work</p>
          <ul>
            {earlierWork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
