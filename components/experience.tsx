"use client";

import { useState } from "react";
import { jobs } from "@/lib/content";
import { ExternalLinks } from "@/components/external-links";
import { Reveal } from "@/components/reveal";

export function Experience() {
  const [openCompany, setOpenCompany] = useState<string>(jobs[0].company);

  return (
    <section className="section muted-bg" id="experience">
      <div className="shell split">
        <Reveal>
          <p className="eyebrow">Career journey</p>
          <h2>
            Experience that
            <br />
            <em>keeps compounding.</em>
          </h2>
          <p className="muted experience-intro">
            Select a role to expand the work behind the title.
          </p>
        </Reveal>
        <div className="timeline">
          {jobs.map((job, index) => {
            const open = openCompany === job.company;
            return (
              <Reveal key={job.company} delay={index * 0.05}>
                <article className={open ? "is-open" : ""}>
                  <button
                    className="timeline-toggle"
                    type="button"
                    aria-expanded={open}
                    onClick={() =>
                      setOpenCompany(open ? "" : job.company)
                    }
                  >
                    <small>{job.period}</small>
                    <h3>{job.role}</h3>
                    <p className="company">{job.company}</p>
                  </button>
                  {open ? (
                    <div className="timeline-body">
                      <p>{job.summary}</p>
                      <ul>
                        {job.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      {"url" in job || "links" in job ? (
                        <ExternalLinks
                          className="timeline-links"
                          links={[
                            ...("url" in job
                              ? [{ href: job.url, label: `Visit ${job.company}` }]
                              : []),
                            ...("links" in job ? job.links : []),
                          ]}
                        />
                      ) : null}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
