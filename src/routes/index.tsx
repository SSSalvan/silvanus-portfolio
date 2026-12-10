import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import heroImg from "@/assets/hero-mountains.jpg";
import dragonImg from "@/assets/ink-dragon.jpg";
import profileImg from "@/assets/profile.jpg";
import {
  categories,
  contact,
  experience,
  filterProjects,
  glyphFor,
  projects,
  projectMedia,
  publications,
  reel,
  type Category,
} from "@/content/portfolio";
import { useReveal, useActiveSection } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Silvanus Alvan · Machine Learning Engineer" },
      { name: "description", content: "Silvanus Alvan builds machine learning systems that work: computer vision, Indonesian NLP, and 3D reconstruction research turned into real software." },
      { property: "og:title", content: "Silvanus Alvan · Machine Learning Engineer" },
      { property: "og:description", content: "Research-minded engineering across computer vision, language systems and 3D. Selected work, publications and contact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const chapters = [
  { id: "top", glyph: "壹", label: "Prologue" },
  { id: "work", glyph: "貳", label: "Works" },
  { id: "research", glyph: "參", label: "Research" },
  { id: "about", glyph: "肆", label: "About" },
  { id: "contact", glyph: "伍", label: "Contact" },
];
const showcaseProjects = projects.slice(0, 9);
// Enable project media to display project images
const showProjectMedia = true;

function Index() {
  useReveal();
  const active = useActiveSection(chapters.map((c) => c.id));
  return (
    <>
      <Intro />
      <a href="#main" className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-background focus:p-3">
        Skip to content
      </a>
      <Nav />
      <Rail active={active} />
      <main id="main">
        <Hero />
        <Reel />
        <Strip />
        <Work />
        <Research />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ───────── Intro blade ───────── */
function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("slash-on")) return;
    // `dragon-on` runs the one-shot descent from the cloud header; it is dropped once the
    // dragon has landed so the element falls back to its static background state.
    root.classList.add("dragon-on");
    let revealed = false;
    const markSeen = () => { try { sessionStorage.setItem("slash-seen", "1"); } catch { /* private mode */ } };
    const reveal = () => { if (revealed) return; revealed = true; window.dispatchEvent(new Event("intro:done")); };
    const finish = () => { root.classList.remove("slash-on"); root.classList.remove("dragon-on"); markSeen(); reveal(); };
    const openT = window.setTimeout(() => root.classList.remove("slash-on"), 1700);
    const revealT = window.setTimeout(reveal, 2150);
    const restT = window.setTimeout(finish, 2650);
    const skip = () => { [openT, revealT, restT].forEach((id) => window.clearTimeout(id)); finish(); };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      [openT, revealT, restT].forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);
  return (
    <div className="slash-intro" aria-hidden="true">
      <div className="slash-half up" />
      <div className="slash-half down" />
      <div className="slash-word">劍 心</div>
      <div className="slash-cut" />
    </div>
  );
}

/* ───────── Navigation ───────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["#work", "Works"],
    ["#research", "Research"],
    ["#about", "About"],
  ];
  return (
    <header className={`cloud-nav fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-700 ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10" aria-label="Primary">
        <a href="#top" className="flex items-center gap-3" aria-label="Silvanus Alvan home">
          <span className="seal h-9 w-9 text-lg">銀</span>
          <span className="label hidden text-foreground sm:inline">Silvanus Alvan</span>
        </a>
        <div className="hidden items-center gap-10 md:flex">
          {links.map(([h, l]) => (
            <a key={h} href={h} className="label link-ink text-muted-foreground hover:text-foreground">{l}</a>
          ))}
          <a href="#contact" className="label link-ink text-jade">Get in touch ↗</a>
        </div>
        <button className="label md:hidden" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <div id="mnav" className={`md:hidden overflow-hidden border-border bg-background transition-[max-height] duration-700 ${open ? "max-h-80" : "max-h-0"}`}>
        <div className="flex flex-col gap-1 px-5 pb-6">
          {[...links, ["#contact", "Contact"]].map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="display py-2 text-4xl">{l}</a>
          ))}
        </div>
      </div>
    </header>
  );
}

function Rail({ active }: { active: string }) {
  return (
    <aside className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex" aria-label="Chapters">
      {chapters.map((c) => (
        <a key={c.id} href={`#${c.id}`} className="rail-item group flex items-center gap-3" data-active={active === c.id} aria-label={c.label}>
          <span className="rail-dot" />
          <span className="rail-glyph brush text-sm text-muted-foreground transition-colors group-hover:text-foreground">{c.glyph}</span>
        </a>
      ))}
    </aside>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  const [ready, setReady] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // On a first visit the copy waits for the dragon to land (`intro:done`).
    const introPlaying = document.documentElement.classList.contains("slash-on");
    const onIntroDone = () => setReady(true);
    const t = introPlaying ? 0 : window.setTimeout(() => setReady(true), 80);
    if (introPlaying) window.addEventListener("intro:done", onIntroDone, { once: true });
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 1200);
        if (imgRef.current) imgRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(${1.08 + y * 0.0001})`;
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("intro:done", onIntroDone);
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className={`relative flex min-h-[100svh] flex-col overflow-hidden ${ready ? "hero-ready" : ""}`}>
      <div ref={imgRef} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.08)" }}>
        <img src={heroImg} alt="" width={1920} height={1088} className={`h-full w-full object-cover object-[70%_center] transition-opacity duration-[1200ms] ${ready ? "opacity-90" : "opacity-0"}`} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
      <div className="mist" /><div className="mist b" />
      <div className="dragon-descent" aria-hidden="true">
        <div className="dragon-fall">
          <img src={dragonImg} alt="" width={1024} height={1536} />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-end px-5 pb-10 pt-32 md:px-10 xl:pl-24">
        <p className={`label mb-8 flex items-center gap-3 text-jade transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-jade" /> Machine learning &amp; research
        </p>
        <h1 className="display max-w-[14ch] text-[clamp(3.4rem,9.5vw,9.5rem)]">
          <span className="line-mask"><span style={{ "--d": "0ms" } as CSSProperties}>I build machine</span></span>
          <span className="line-mask"><span style={{ "--d": "120ms" } as CSSProperties}>learning systems</span></span>
          <span className="line-mask relative"><span style={{ "--d": "240ms" } as CSSProperties} className="italic text-jade">that work.</span></span>
        </h1>
        <svg className="stroke-draw -mt-2 h-6 w-[min(28rem,70vw)] text-jade" viewBox="0 0 400 20" fill="none" aria-hidden="true">
          <path d="M2 14 C 80 4, 160 18, 240 9 S 360 6, 398 11" pathLength={1} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <div className={`mt-10 grid gap-10 transition-all duration-[900ms] md:grid-cols-[1.2fr_1fr] ${ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: "300ms" }}>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              I'm <span className="text-foreground">Silvanus</span>. I work on computer vision and language models, and I turn research into software people can use.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#work" className="btn-ink">Explore selected work <span aria-hidden="true">↘</span></a>
              <a href={contact.resume} download className="label link-ink text-foreground">Download résumé ↓</a>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4 self-end border-t border-border pt-5">
            {[["Based in", "Tangerang, Indonesia"], ["Currently", "Informatics at UPH"], ["Focus", "ML systems"]].map(([k, v]) => (
              <div key={k}><dt className="label text-muted-foreground">{k}</dt><dd className="mt-2 text-sm">{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-28 z-10 hidden flex-col items-center gap-6 md:flex xl:right-12">
        <span className="brush text-3xl leading-[1.4] text-foreground/80 [writing-mode:vertical-rl]">匠心築道</span>
        <span className="seal h-8 w-8 text-sm">印</span>
        <span className="label text-[0.6rem] text-muted-foreground [writing-mode:vertical-rl]">Quietly building what comes next</span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] items-center gap-4 px-5 pb-6 md:px-10 xl:pl-24">
        <span className="label text-muted-foreground">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-border"><span className="scroll-cue absolute inset-0 bg-jade" /></span>
        <span className="label ml-auto text-muted-foreground">Chapter 壹 / 伍</span>
      </div>
    </section>
  );
}

/* ───────── Showreel ───────── */
function Reel() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // It starts when the reel reaches your eyes and pauses when you scroll past,
  // the way a video behaves when it is simply playing in the room.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section id="reel" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10 xl:pl-24">
        <div className="reveal mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <p className="label flex items-center gap-4 text-jade">
            <span className="brush text-2xl">映</span>Showreel · Selected works 2026
          </p>
          <p className="label text-muted-foreground">Twelve projects · 2:40</p>
        </div>
        <div className="plate reveal">
          <video
            ref={videoRef}
            className="block aspect-video w-full"
            src={reel.src}
            poster={reel.poster}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Portfolio showreel: selected works 2026"
          />
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <section className="relative border-y border-border py-24 md:py-36">
      <div className="mx-auto grid max-w-[1500px] items-end gap-12 px-5 md:grid-cols-[1fr_auto] md:px-10 xl:pl-24">
        <p className="reveal display text-[clamp(2.2rem,5.5vw,5rem)]">
          Curiosity is the starting point.<br />
          <span className="italic text-muted-foreground">Careful engineering makes it useful.</span>
        </p>
        <div className="reveal flex items-center gap-6" style={{ "--d": "200ms" } as CSSProperties}>
          <span className="brush text-8xl leading-none text-jade/70">水</span>
          <p className="label leading-loose text-muted-foreground">Work across<br />models, methods,<br />and systems</p>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ chapter, glyph, title, em, aside }: { chapter: string; glyph: string; title: string; em: string; aside?: string }) {
  return (
    <div className="mb-16 grid gap-8 md:mb-24 md:grid-cols-[1fr_minmax(0,24rem)] md:items-end">
      <div className="reveal">
        <p className="label mb-6 flex items-center gap-4 text-jade"><span className="brush text-2xl">{glyph}</span>{chapter}</p>
        <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">{title} <em className="text-jade">{em}</em></h2>
      </div>
      {aside && <p className="reveal leading-relaxed text-muted-foreground" style={{ "--d": "150ms" } as CSSProperties}>{aside}</p>}
    </div>
  );
}

/* ───────── Work ───────── */
function Work() {
  const [cat, setCat] = useState<"all" | Category>("all");
  // Keep the homepage showcase focused; the full archive remains available in the content file.
  const list = useMemo(() => filterProjects(showcaseProjects, cat), [cat]);
  const featured = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);
  const num = (t: string) => String(projects.findIndex((p) => p.title === t) + 1).padStart(2, "0");

  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10 xl:pl-24">
        <SectionHead chapter="Chapter I · Selected works" glyph="貳" title="Selected" em="work." aside="A field notebook of research, products, coursework, and experiments, from thesis-grade 3D vision to software in daily use." />

        <div className="sticky top-[68px] z-30 -mx-5 mb-14 flex flex-wrap items-center gap-2 bg-background/85 px-5 py-4 backdrop-blur-md md:-mx-10 md:px-10" role="group" aria-label="Filter projects by discipline">
          {categories.map((c) => (
            <button key={c.id} type="button" className="filter-chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              <span className="brush text-sm normal-case tracking-normal">{c.glyph}</span>{c.label}
            </button>
          ))}
          <span className="label ml-auto text-muted-foreground" aria-live="polite">{list.length} / {showcaseProjects.length} projects</span>
        </div>

        {featured.length > 0 && (
          <div className="mb-24 grid gap-8 md:grid-cols-2">
            {featured.map((p, i) => (
              <article
                key={p.title}
                className={`reveal plate project-card group overflow-hidden ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr]" : "flex flex-col"}`}
                style={{ "--d": `${(i % 2) * 120}ms` } as CSSProperties}
              >
                {showProjectMedia && projectMedia[p.title] && (
                  <div className={`project-media ${i === 0 ? "h-full min-h-[18rem] md:min-h-[24rem]" : "aspect-[16/9]"}`}>
                    <img
                      className="project-thumb"
                      src={projectMedia[p.title].image}
                      alt={`${p.title} project capture`}
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="label text-jade">{num(p.title)} · {p.kicker}</span>
                      <span className="seal h-6 w-6 text-[0.65rem]" aria-hidden="true">{glyphFor(p.cat)}</span>
                    </div>
                    <h3 className={`display mb-3 ${i === 0 ? "text-[clamp(2.2rem,4vw,3.8rem)]" : "text-[clamp(1.75rem,2.6vw,2.4rem)]"}`}>{p.title}</h3>
                    <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">{p.desc}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border/60 pt-4">
                    <ul className="flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="label border border-border px-2.5 py-1 text-[0.6rem] text-muted-foreground">{t}</li>)}</ul>
                    <div className="ml-auto flex items-center gap-4">
                      <ProjectLink p={p} />
                      {showProjectMedia && projectMedia[p.title]?.film && <a className="label link-ink whitespace-nowrap text-jade" href={projectMedia[p.title].film} target="_blank" rel="noreferrer">Watch demo ↗</a>}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <div>
            <p className="label mb-6 text-muted-foreground">The archive · {rest.length} entries</p>
            <ol className="border-b border-border">
              {rest.map((p) => (
                <li key={p.title} className="ledger-row group" tabIndex={-1}>
                  {showProjectMedia && projectMedia[p.title] && <img className="ledger-image" src={projectMedia[p.title].image} alt={`${p.title} project capture`} loading="lazy" />}
                  <span className="label text-muted-foreground">{num(p.title)}</span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <h3 className="ledger-title display text-[clamp(1.8rem,3.4vw,2.8rem)]">{p.title}</h3>
                      <span className="label text-[0.6rem] text-muted-foreground">{p.kicker}</span>
                    </div>
                    <div className="ledger-detail"><div>
                      <p className="max-w-2xl pt-4 leading-relaxed text-muted-foreground">{p.desc}</p>
                      <ul className="flex flex-wrap gap-2 pt-4">{p.tags.map((t) => <li key={t} className="label border border-border px-2.5 py-1.5 text-[0.6rem] text-muted-foreground">{t}</li>)}</ul>
                      <div className="pt-4 md:hidden"><ProjectLink p={p} /></div>
                    </div></div>
                  </div>
                  <div className="hidden md:block"><ProjectLink p={p} /></div>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div className="mt-14 flex justify-end">
          <a href={contact.github} target="_blank" rel="noreferrer" className="label link-ink text-foreground">Browse all repositories ↗</a>
        </div>
      </div>
    </section>
  );
}

function ProjectLink({ p }: { p: { repo?: string; local?: string; title: string } }) {
  if (p.repo) return <a href={p.repo} target="_blank" rel="noreferrer" className="label link-ink whitespace-nowrap text-jade" aria-label={`${p.title} repository on GitHub`}>Repository ↗</a>;
  return <span className="label whitespace-nowrap text-[0.6rem] text-muted-foreground/70">{p.local ?? "Private / client"}</span>;
}

/* ───────── Research (paper scroll) ───────── */
function Research() {
  return (
    <section id="research" className="paper overflow-hidden py-28 md:py-40">
      <img src={dragonImg} alt="" width={1024} height={1536} loading="lazy" className="pointer-events-none absolute -right-24 top-0 h-full w-auto max-w-none opacity-40 mix-blend-multiply [mask-image:linear-gradient(90deg,transparent,black_35%)] md:right-0 md:opacity-70" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 md:px-10 xl:pl-24">
        <div className="reveal mb-16 max-w-3xl">
          <p className="label mb-6 flex items-center gap-4 text-jade-deep"><span className="brush text-2xl">參</span>Chapter II · Research</p>
          <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">Research I'm <em className="text-jade-deep">working on.</em></h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper-muted">I work on computer vision and NLP. Recent projects build 3D scene geometry from model outputs, and make long Indonesian lecture recordings easier to search.</p>
        </div>
        <div className="max-w-3xl">
          {publications.map((p, i) => (
            <article key={p.title} className="reveal group mb-8" style={{ "--d": `${i * 150}ms` } as CSSProperties}>
              <div className="scroll-rod" />
              <div className="mx-3 bg-paper/80 px-6 py-8 shadow-[0_20px_40px_-30px_oklch(0_0_0/0.5)] backdrop-blur-sm md:px-10">
                <div className="mb-4 flex items-center justify-between">
                  <span className="label text-paper-muted">{p.year} · Paper {i === 0 ? "I" : "II"}</span>
                  <span className="seal h-auto w-auto px-2 py-1 font-mono text-[0.6rem] tracking-[0.15em]">{p.venue}</span>
                </div>
                <h3 className="display text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.08]">{p.title}</h3>
              </div>
              <div className="scroll-rod" />
            </article>
          ))}
          <p className="label text-paper-muted">Links will be added once the proceedings are online.</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── About ───────── */
function About() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10 xl:pl-24">
        <SectionHead chapter="Chapter III · About me" glyph="肆" title="About me," em="in short." />
        <div className="grid gap-16 md:grid-cols-[1.3fr_1fr]">
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p className="reveal display text-[clamp(1.7rem,2.6vw,2.4rem)] leading-snug text-foreground">I'm a seventh-semester Informatics student at Universitas Pelita Harapan, studying Data Science and working toward a career in machine learning engineering.</p>
            <p className="reveal">I move between research and real code: testing model ideas, checking how they behave, and turning useful ideas into software people can run. I care about evaluation, edge cases, and the systems around the model.</p>
            <p className="reveal">Outside research, I've built web and mobile apps, automated repetitive work with Python, and published two papers in 2026. I'm looking for teams where careful experiments and practical engineering help each other.</p>
          </div>
          <dl className="reveal self-start border-t border-border" style={{ "--d": "150ms" } as CSSProperties}>
            <figure className="reveal portrait mb-8" style={{ "--d": "80ms" } as CSSProperties}>
              <img src={profileImg} alt="Portrait of Silvanus Alvan" width={1200} height={1200} loading="lazy" />
              <figcaption className="label mt-3 px-1 text-muted-foreground">Silvanus Alvan · Tangerang, Indonesia</figcaption>
            </figure>
            {[
              ["Education", "Universitas Pelita Harapan", "B.CompSc, Data Science"],
              ["Academic record", "3.71 / 4.00", "Cumulative GPA"],
              ["Languages", "English and Indonesian", "Mandarin, HSK 3"],
              ["Interests", "Vision, NLP, 3D", "Research and engineering"],
            ].map(([k, a, b]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-border py-5">
                <dt className="label pt-1 text-muted-foreground">{k}</dt>
                <dd><span className={k === "Academic record" ? "display text-4xl text-jade" : "text-foreground"}>{a}</span><span className="block text-sm text-muted-foreground">{b}</span></dd>
              </div>
            ))}
            <a href={contact.resume} download className="label link-ink mt-6 text-jade">Full résumé PDF ↓</a>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="relative border-t border-border py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10 xl:pl-24">
        <SectionHead chapter="Chapter IV · Work experience" glyph="道" title="Where I've" em="worked." aside="A couple of jobs where I used my technical and analytical skills." />
        <ol>
          {experience.map((e, i) => (
            <li key={e.org} className="reveal grid gap-4 border-t border-border py-10 md:grid-cols-[14rem_1fr_1.3fr] md:gap-10" style={{ "--d": `${i * 120}ms` } as CSSProperties}>
              <span className="label text-jade">{e.when}</span>
              <div><h3 className="display text-4xl">{e.org}</h3><p className="mt-2 text-muted-foreground">{e.role}</p></div>
              <p className="leading-relaxed text-muted-foreground">{e.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Contact ───────── */
function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-32 md:py-48">
      <div className="mist" />
      <span aria-hidden="true" className="brush pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 text-[38vw] leading-none text-foreground/[0.03]">終</span>
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10 xl:pl-24">
        <p className="reveal label mb-8 flex items-center gap-4 text-jade"><span className="brush text-2xl">伍</span>Last chapter · Let's talk</p>
        <h2 className="reveal display text-[clamp(3.5rem,12vw,12rem)]">Let's make<br />something <em className="text-jade">good.</em></h2>
        <div className="reveal mt-14 grid gap-10 md:grid-cols-[1fr_auto] md:items-end" style={{ "--d": "200ms" } as CSSProperties}>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">Open to machine learning jobs, research work, and interesting technical projects.</p>
          <div className="flex flex-col gap-5">
            <a href={`mailto:${contact.email}`} className="btn-ink">Start a conversation ↗</a>
            <a href={`mailto:${contact.email}`} className="link-ink text-foreground">{contact.email}</a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="label link-ink text-muted-foreground hover:text-foreground">GitHub / SSSalvan ↗</a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="label link-ink text-muted-foreground hover:text-foreground">LinkedIn / Silvanus Alvan ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-5 py-8 md:px-10 xl:pl-24">
        <span className="label text-muted-foreground">© 2026 Silvanus Alvan · Tangerang, Indonesia · Open to work</span>
        <span className="label text-muted-foreground">Made with patience, curiosity, and a little bit of mist.</span>
        <a href="#top" className="label link-ink text-foreground">Back to top ↑</a>
      </div>
    </footer>
  );
}
