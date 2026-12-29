import { Reveal } from "@/components/reveal";

export function Education() {
  return (
    <section className="shell education">
      <Reveal>
        <p className="eyebrow">Education</p>
        <h2>
          Strong foundations.
          <br />
          <em>Continuous learning.</em>
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="education-card">
          <b>B.Tech — Information Technology</b>
          <p>Thiagarajar College of Engineering · 2015</p>
          <small>CGPA 9.3 / 10</small>
        </div>
      </Reveal>
    </section>
  );
}
