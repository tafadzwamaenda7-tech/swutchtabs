import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CtaBand } from "@/components/site/Footer";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Tabline Studio" },
      { name: "description", content: "Selected websites, apps and systems we've built for Zimbabwean clients." },
      { property: "og:title", content: "Work — Tabline Studio" },
      { property: "og:description", content: "Selected projects from our Harare studio." },
    ],
  }),
  component: Work,
});

const PROJECTS = [
  { name: "Runner Express", cat: "Web App", desc: "Errand and delivery booking platform", img: hero2 },
  { name: "Zambezi Trails", cat: "Website", desc: "Travel agency site with tour bookings", img: hero1 },
  { name: "Brightpath Academy", cat: "Business System", desc: "School fees and records system", img: hero3 },
];
const CATS = ["All", "Website", "Web App", "Business System"];

function Work() {
  const [cat, setCat] = useState("All");
  const list = PROJECTS.filter((p) => cat === "All" || p.cat === cat);
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-24">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Selected work</div>
        <h1 className="text-5xl font-extrabold md:text-7xl">Recent projects.</h1>
        <div className="mt-10 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-5 py-2 text-sm ${cat === c ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>{c}</button>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2">
        {list.map((p) => (
          <article key={p.name} className="group overflow-hidden rounded-3xl border bg-card">
            <div className="aspect-video overflow-hidden"><img src={p.img} alt={p.name} loading="lazy" width={1920} height={1088} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
            <div className="p-6"><div className="text-xs uppercase tracking-widest text-muted-foreground">{p.cat}</div><h2 className="mt-2 text-2xl font-bold">{p.name}</h2><p className="text-muted-foreground">{p.desc}</p></div>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
