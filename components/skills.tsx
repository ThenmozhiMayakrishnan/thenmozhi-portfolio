"use client";

import { useState } from "react";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Terminal,
  Workflow,
} from "lucide-react";
import { skillGroups } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const icons = [Terminal, Code2, Database, Cloud, BrainCircuit, Workflow];

export function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section className="shell section" id="skills">
      <Reveal>
        <div className="section-head">
          <div>
            <p className="eyebrow">Tools and technologies</p>
            <h2>
              My engineering
              <br />
              <em>toolkit.</em>
            </h2>
          </div>
          <p className="muted">
            Select a skill area to see how it shows up in production work.
          </p>
        </div>
      </Reveal>
      <div className="skills">
        {skillGroups.map((group, index) => {
          const Icon = icons[index];
          const selected = active === index;
          return (
            <Reveal key={group.title} delay={index * 0.04}>
              <button
                className={`skill-card ${selected ? "is-active" : ""}`}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
              >
                <Icon size={20} />
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                {selected ? <small>{group.related}</small> : null}
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
