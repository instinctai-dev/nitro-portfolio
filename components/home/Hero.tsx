"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { clamp, smooth, span } from "@/lib/gl";
import { site } from "@/lib/site";
import { stage } from "@/lib/stage";
import s from "./Hero.module.css";

const PHOTO = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/portrait.webp";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const $ = (k: string) => el.querySelector<HTMLElement>(`[data-part="${k}"]`)!;
    const parts = { name: $("name"), who: $("who"), rest: el.querySelectorAll<HTMLElement>('[data-part="rest"]') };
    let gone = false;

    // Same moments as the loader: the name comes in as the wall falls away.
    const pose = (t: number) => {
      const inName = clamp((t - 3.4) / 1.1);
      parts.name.style.opacity = String(inName);
      parts.name.style.transform = inName < 1 ? `translateY(${((1 - smooth(inName)) * 22).toFixed(2)}px)` : "";
      parts.who.style.transform = `translateX(-50%) scale(${(1.06 - 0.06 * smooth(span(t, 3.2, 1.5))).toFixed(4)})`;
      const show = clamp((t - 4.3) / 0.5);
      parts.rest.forEach((n) => (n.style.opacity = show < 1 ? String(show) : ""));
    };
    pose(stage.time);
    const stop = stage.watch(pose);
    // The picture is a plain file; there is nothing to wait for but the decode.
    const img = el.querySelector("img");
    const ready = img?.decode?.() ?? Promise.resolve();
    ready.catch(() => undefined).then(() => {
      if (!gone) stage.arrive();
    });

    // The letters catch the light where the pointer passes.
    const at = { x: 0, y: 0, r: 0 };
    const paint = () => {
      const b = parts.name.getBoundingClientRect();
      parts.name.style.setProperty("--px", `${at.x - b.left}px`);
      parts.name.style.setProperty("--py", `${at.y - b.top}px`);
      parts.name.style.setProperty("--pr", `${at.r}px`);
    };
    const near = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (at.r < 1) Object.assign(at, { x: e.clientX, y: e.clientY });
      gsap.to(at, { x: e.clientX, y: e.clientY, r: innerHeight * 0.24, duration: 0.55, ease: "power3.out", overwrite: true, onUpdate: paint });
    };
    const away = () => gsap.to(at, { r: 0, duration: 0.7, ease: "power2.inOut", overwrite: true, onUpdate: paint });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!calm) {
      el.addEventListener("pointermove", near, { passive: true });
      el.addEventListener("pointerleave", away);
    }
    return () => {
      gone = true;
      stop();
      gsap.killTweensOf(at);
      el.removeEventListener("pointermove", near);
      el.removeEventListener("pointerleave", away);
    };
  }, []);

  return (
    <section ref={root} className={s.hero} data-tone="paper" data-hero aria-label="Introduction">
      <h1 className={s.name} data-part="name">
        <span className={s.words} data-text={`${site.name}`}>
          Mohamed Nitro
        </span>
      </h1>
      <p data-part="rest" className={s.role}>
        {site.role}, {site.city}
      </p>
      <div data-part="who" className={s.who}>
        {/* eslint-disable-next-line @next/next/no-img-element -- sized by the frame, not by the layout */}
        <img src={PHOTO} width={1000} height={914} alt="Mohamed Nitro" fetchPriority="high" />
      </div>
      <p data-part="rest" className={s.pitch}>
        Fifteen projects, twelve of them open in a browser: Arabic-first websites, stores, bots and a desktop coding agent.
      </p>
      <div data-part="rest" className={s.actions}>
        <a className="btn" href="#work">
          See my work
        </a>
        <a className="btn line" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </section>
  );
}
