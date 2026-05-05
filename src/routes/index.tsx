import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Star, Sparkles } from "lucide-react";
import phoneImg from "@/assets/work-phone.jpg";
import archImg from "@/assets/work-architecture.jpg";
import fashionImg from "@/assets/work-fashion.jpg";
import workspaceImg from "@/assets/work-workspace.jpg";
import geoImg from "@/assets/work-geometric.jpg";
import interiorImg from "@/assets/work-interior.jpg";
import teamImg from "@/assets/about-team.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="mx-auto max-w-[1400px] px-6 md:px-8 py-6 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-tight">
          CREATIVE<span className="text-primary">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wider">
          {["ABOUT", "WORK", "SERVICES", "CONTACT"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="relative group">
              {l}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>
        <button className="bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold tracking-wider hover:bg-foreground transition inline-flex items-center gap-2">
          START PROJECT <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const services = ["UI/UX Design", "Web Development", "Brand Identity", "Digital Marketing"];
  return (
    <section className="relative grid-bg pt-32 pb-12 overflow-hidden noise">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/15 blur-3xl pointer-events-none" />
      <div className="absolute top-32 right-12 hidden lg:flex items-center gap-2 text-xs font-mono tracking-widest">
        <span className="w-2 h-2 rounded-full bg-primary blink" /> AVAILABLE FOR PROJECTS · 2026
      </div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-8 relative">
        <p className="text-primary text-sm font-semibold tracking-widest mb-6 animate-fade-up flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> AWARD-WINNING STUDIO
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(3rem,9vw,8.5rem)] font-display animate-fade-up">
              WE CREATE<br />
              <span className="text-stroke">EXCEPTIONAL</span><br />
              <span className="text-primary italic">EXPERIENCES</span>
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-8 lg:pt-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <ul className="space-y-3 text-sm">
              {services.map((s, i) => (
                <li key={s} className="flex items-center gap-4 group cursor-default">
                  <span className="text-muted-foreground font-mono">//{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 border-t border-foreground/30 group-hover:border-primary transition" />
                  <span className="font-medium group-hover:text-primary transition">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <div className="lg:col-span-5 bg-foreground text-background p-6 text-sm leading-relaxed relative">
            <span className="absolute -top-3 -left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 tracking-widest">EST. 2010</span>
            An innovative design studio dedicated to creating striking digital solutions for brands that are fearless in their pursuit of uniqueness and excellence, allowing them to stand out brilliantly in a crowded marketplace.
          </div>
          <div className="lg:col-span-7 flex justify-end">
            <button className="flex items-center gap-4 group">
              <span className="font-semibold tracking-widest text-sm">EXPLORE WORK</span>
              <span className="bg-primary text-primary-foreground p-3 group-hover:translate-x-2 transition">
                <ArrowRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20 border-t border-b border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-6 md:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            ["250+", "PROJECTS DELIVERED"],
            ["98%", "CLIENT SATISFACTION"],
            ["15", "YEARS EXPERIENCE"],
            ["50+", "INDUSTRY AWARDS"],
          ].map(([n, l], i) => (
            <div key={l} className="group relative">
              {i > 0 && <span className="hidden md:block absolute -left-4 top-2 bottom-2 w-px bg-foreground/15" />}
              <div className="font-display text-5xl md:text-6xl group-hover:text-primary transition">{n}</div>
              <div className="mt-2 text-xs font-semibold tracking-widest text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["DESIGN", "★", "STRATEGY", "★", "BRANDING", "★", "DEVELOPMENT", "★", "MOTION", "★", "DIRECTION", "★"];
  const row = [...items, ...items];
  return (
    <div className="bg-foreground text-background py-6 overflow-hidden border-y border-background/10">
      <div className="flex marquee-track whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className={`px-8 font-display text-3xl md:text-5xl ${t === "★" ? "text-primary" : ""}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-muted relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-3">
          <p className="text-primary text-sm font-semibold tracking-widest">— ABOUT US</p>
        </div>
        <div className="lg:col-span-9">
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-display">
            WE ARE A <span className="text-primary">CREATIVE</span><br />POWERHOUSE
          </h2>
          <div className="mt-8 grid md:grid-cols-2 gap-8 max-w-4xl">
            <p className="text-muted-foreground leading-relaxed">
              With a passion for design excellence, we elevate brands by merging creativity with strategy. Our approach captivates audiences and fosters connections.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every brand stands out and resonates with its market through our considered, research-driven process and obsession with craft.
            </p>
          </div>
          <div className="relative mt-12 group overflow-hidden">
            <img src={teamImg} alt="Team meeting in studio" width={1024} height={640} loading="lazy" className="w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute bottom-6 left-6 bg-foreground text-background px-4 py-2 text-xs tracking-widest font-semibold">
              OUR STUDIO · NEW YORK
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkCard({ src, label, num }: { src: string; label: string; num: string }) {
  return (
    <div className="work-card relative group overflow-hidden tilt-card cursor-pointer">
      <img src={src} alt={label} loading="lazy" className="w-full h-full object-cover aspect-square" />
      <div className="absolute top-4 left-4 bg-paper/90 backdrop-blur px-3 py-1 text-xs font-mono">{num}</div>
      <div className="absolute bottom-4 left-4 right-4 bg-foreground text-background px-4 py-3 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-widest">{label}</span>
        <ArrowUpRight className="w-4 h-4 text-primary group-hover:rotate-45 transition" />
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-3">
            <p className="text-primary text-sm font-semibold tracking-widest">— WORKS</p>
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-display">
              SELECTED <span className="text-primary">WORK</span> FROM<br />RECENT PROJECTS
            </h2>
            <p className="mt-6 text-sm text-muted-foreground max-w-xl">
              We bring brands to life by blending creativity with strategy. Our portfolio showcases designs that engage audiences and build lasting connections.
            </p>
          </div>
          <div className="lg:col-span-3 flex lg:justify-end items-start">
            <button className="flex items-center gap-3 group">
              <span className="font-semibold text-sm tracking-widest">EXPLORE MORE</span>
              <span className="bg-primary text-primary-foreground p-3 group-hover:translate-x-1 transition"><ArrowRight className="w-4 h-4" /></span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="md:row-span-2 md:col-span-1">
            <WorkCard src={phoneImg} label="MINIMAL AESTHETICS" num="01" />
          </div>
          <WorkCard src={archImg} label="MODERN ARCHITECTURE" num="02" />
          <WorkCard src={fashionImg} label="EDITORIAL FASHION" num="03" />
          <WorkCard src={workspaceImg} label="WORKSPACE INNOVATION" num="04" />
          <WorkCard src={geoImg} label="GEOMETRIC PATTERNS" num="05" />
          <WorkCard src={interiorImg} label="INTERIOR ELEGANCE" num="06" />
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  { n: "01", title: "BRAND IDENTITY", desc: "We craft distinctive brand identities that capture your essence and resonate with your audience.", tags: ["LOGO DESIGN", "VISUAL SYSTEMS", "BRAND GUIDELINES", "ART DIRECTION"] },
  { n: "02", title: "DIGITAL DESIGN", desc: "Creating seamless digital experiences that combine aesthetic excellence with functional precision.", tags: ["UI/UX DESIGN", "WEB DESIGN", "MOBILE APPS", "PROTOTYPING"], dark: true },
  { n: "03", title: "CREATIVE DIRECTION", desc: "Strategic creative leadership that transforms your vision into compelling visual narratives.", tags: ["CAMPAIGN STRATEGY", "CONTENT CREATION", "PHOTOGRAPHY", "VIDEO PRODUCTION"] },
  { n: "04", title: "DEVELOPMENT", desc: "Engineering performant, scalable web platforms with attention to every interaction detail.", tags: ["FRONTEND", "BACKEND", "CMS", "E-COMMERCE"], dark: true },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-muted">
      <div className="mx-auto max-w-[1400px] px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-3">
            <p className="text-primary text-sm font-semibold tracking-widest">— WHAT WE DO</p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-display">
              SERVICES THAT MAKE A<br />LASTING <span className="text-primary">IMPACT</span>
            </h2>
            <p className="mt-6 text-sm text-muted-foreground max-w-2xl">
              We elevate brands by merging creativity with strategy. Our approach captivates audiences and builds lasting results.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {SERVICES.map((s) => (
            <div key={s.n} className={`group grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 border transition-all duration-300 hover:translate-x-1 ${s.dark ? "bg-foreground text-background border-foreground" : "bg-card border-foreground/10 hover:border-primary"}`}>
              <div className="lg:col-span-1 text-primary font-mono text-sm">{s.n}</div>
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl md:text-3xl flex items-center gap-3">
                  {s.title}
                  <ArrowUpRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition" />
                </h3>
                <p className={`mt-3 text-sm ${s.dark ? "text-background/70" : "text-muted-foreground"}`}>{s.desc}</p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-2 text-sm content-center">
                {s.tags.map((t) => (
                  <div key={t} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-primary" />
                    <span className="font-medium tracking-wider">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { q: "They transformed our brand into something we never imagined possible. Pure magic.", a: "SARAH CHEN", r: "CEO · NORTHWIND" },
    { q: "An obsession with detail that translated directly into measurable business growth.", a: "MARCUS REID", r: "FOUNDER · ATLAS" },
    { q: "The most creative partnership we've ever experienced. Bold, fearless, brilliant.", a: "ELENA MORALES", r: "CMO · VERTEX" },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-8">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-display max-w-2xl">
            WHAT CLIENTS<br /><span className="text-primary">SAY</span> ABOUT US
          </h2>
          <div className="flex items-center gap-2 text-sm">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-primary text-primary" />)}
            <span className="ml-2 font-semibold">4.9 / 5 · 200+ REVIEWS</span>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {t.map((x, i) => (
            <div key={i} className="border border-foreground/15 p-8 bg-card hover:bg-foreground hover:text-background transition group">
              <div className="text-primary font-display text-5xl leading-none">"</div>
              <p className="mt-4 text-lg leading-snug">{x.q}</p>
              <div className="mt-8 pt-6 border-t border-foreground/15 group-hover:border-background/20">
                <div className="font-semibold text-sm tracking-wider">{x.a}</div>
                <div className="text-xs text-muted-foreground group-hover:text-background/60 mt-1">{x.r}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="py-32 bg-foreground text-background grid-bg relative overflow-hidden noise">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/30 blur-3xl pointer-events-none" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-8 text-center relative">
        <p className="text-primary text-sm font-semibold tracking-widest mb-6">— LET'S WORK TOGETHER</p>
        <h2 className="text-[clamp(3rem,9vw,9rem)] font-display">
          READY TO CREATE<br />SOMETHING <span className="text-primary italic">BOLD?</span>
        </h2>
        <p className="mt-8 max-w-xl mx-auto text-background/70">
          We partner with ambitious brands to deliver work that moves people and markets. Let's build something extraordinary together.
        </p>
        <button className="mt-12 bg-primary text-primary-foreground px-10 py-5 text-sm font-semibold tracking-widest hover:bg-paper hover:text-foreground transition inline-flex items-center gap-4">
          START A PROJECT <ArrowRight className="w-5 h-5" />
        </button>
        <div className="mt-10 text-sm text-background/60">
          OR EMAIL US AT <a href="mailto:hello@creative.studio" className="text-background underline underline-offset-4">hello@creative.studio</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background/70 border-t border-background/10">
      <div className="mx-auto max-w-[1400px] px-6 md:px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <div className="font-display text-background text-xl">CREATIVE<span className="text-primary">.</span></div>
        <div>© 2026 CREATIVE STUDIO. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-6 text-xs tracking-widest">
          <a href="#" className="hover:text-primary transition">INSTAGRAM</a>
          <a href="#" className="hover:text-primary transition">DRIBBBLE</a>
          <a href="#" className="hover:text-primary transition">BEHANCE</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Services />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
