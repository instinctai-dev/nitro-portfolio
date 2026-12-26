import { facts, site } from "@/lib/site";
import { LitText } from "./LitText";
import s from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`wrap section ${s.about}`} aria-labelledby="about-title">
      <h2 id="about-title" className="sr">
        About
      </h2>
      <LitText
        className={s.statement}
        text="I’m a developer in Cairo. I build Arabic-first websites and stores, Telegram bots and a desktop coding agent, and I run my own streetwear brand, FU LUNG. I like shipping things people can actually open and use."
      />
      <div className={s.lower}>
        <dl className={s.facts}>
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="quiet">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className={`row ${s.actions}`}>
          <a className="btn" href="#contact">
            Get in touch
          </a>
          <a className="btn line" href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
