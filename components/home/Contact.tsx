import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import { nav, site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { StartProject } from "./StartProject";
import s from "./Contact.module.css";

const ways: { icon: IconName; label: string; text: string; href: string }[] = [
  { icon: "github", label: "GitHub", text: "mohamedghanem-dev", href: site.github },
  { icon: "whatsapp", label: "WhatsApp", text: "+20 109 509 7334", href: site.whatsapp },
];

export function Contact() {
  return (
    <div data-tone="night" className={s.contact}>
      <section id="contact" className={`wrap ${s.inner}`} aria-labelledby="contact-title">
        <h2 id="contact-title">Start a project</h2>
        <div className={s.columns}>
          <StartProject />
          <div className={s.direct}>
            <p>I’m in Cairo. If you want a site, a store, a bot or an app built, tell me what it has to do.</p>
            <a className={s.mail} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <CopyEmail email={site.email} />
            <ul className={s.ways}>
              {ways.map((w) => (
                <li key={w.label}>
                  <a href={w.href} target="_blank" rel="noopener noreferrer">
                    <Icon name={w.icon} className={s.icon} />
                    <span>{w.label}</span>
                    <span className="quiet">{w.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <footer className={s.foot}>
        <div className={`wrap ${s.end}`}>
          <p className="quiet">
            {site.fullName}, {site.city}
          </p>
          <nav aria-label="Footer">
            {nav.map((n) => (
              <Link key={n.id} href={`/#${n.id}`}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        {/* The ground rises into these letters (components/land.ts). Without WebGL they are plain text. */}
        <p className={s.word} data-ground-word aria-hidden="true">
          <span data-line>Mohamed</span> <span data-line>Nitro</span>
        </p>
      </footer>
    </div>
  );
}
