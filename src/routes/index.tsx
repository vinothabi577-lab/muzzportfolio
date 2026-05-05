import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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
    <header className="absolute top-0 left-0 right-0 z-20">
      <div className="mx-auto max-w-[1400px] px-8 py-6 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-tight">
          CREATIVE<span className="text-primary">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wider">
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#services">SERVICES</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <button className="bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold tracking-wider hover:bg-primary/90 transition">
          START PROJECT
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const services = ["UI/UX Design", "Web Development", "Brand Identity", "Digital Marketing"];
  return (
    <section className="relative grid-bg pt-32 pb-20 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-8">
        <p className="text-primary text-sm font-semibold tracking-widest mb-6">AWARD-WINNING STUDIO</p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(3rem,9vw,8.5rem)] font-display">
              WE CREATE<br />EXCEPTIONAL<br />
              <span className="text-primary">EXPERIENCES</span>
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-8 lg:pt-8">
            <ul className="space-y-3 text-sm">
              {services.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="text-muted-foreground font-mono">//{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 border-t border-foreground/30" />
                  <span className="font-medium">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5 bg-foreground text-background p-6 text-sm leading-relaxed">
            An innovative design studio dedicated to creating striking digital solutions for brands that are fearless in their pursuit of uniqueness and excellence, allowing them to stand out brilliantly in a crowded marketplace.
          </div>
          <div className="lg:col-span-7 flex justify-end">
            <button className="flex items-center gap-4 group">
              <span className="font-semibold tracking-widest text-sm">EXPLORE WORK</span>
              <span className="bg-primary text-primary-foreground p-3 group-hover:translate-x-1 transition">
                <ArrowRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-24 border-t border-foreground/15">
        <div className="mx-auto max-w-[1400px] px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            ["250+", "PROJECTS DELIVERED"],
            ["98%", "CLIENT SATISFACTION"],
            ["15", "YEARS EXPERIENCE"],
            ["50+", "INDUSTRY AWARDS"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-5xl md:text-6xl">{n}</div>
              <div className="mt-2 text-xs font-semibold tracking-widest text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-muted">
      <div className="mx-auto max-w-[1400px] px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-3">
          <p className="text-primary text-sm font-semibold tracking-widest">ABOUT US</p>
        </div>
        <div className="lg:col-span-9">
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-display">
            WE ARE A <span className="text-primary">CREATIVE</span><br />POWERHOUSE
          </h2>
          <p className="mt-8 max-w-2xl text-muted-foreground leading-relaxed">
            With a passion for design excellence, we elevate brands by merging creativity with strategy. Our approach captivates audiences and fosters connections, ensuring every brand stands out and resonates with its market.
          </p>
          <img src={teamImg} alt="Team meeting in studio" width={1024} height={640} loading="lazy" className="mt-12 w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

function WorkCard({ src, label, span = "" }: { src: string; label: string; span?: string }) {
  return (
    <div className={`relative group overflow-hidden ${span}`}>
      <img src={src} alt={label} loading="lazy" className="w-full h-full object-cover aspect-square group-hover:scale-105 transition duration-700" />
      <div className="absolute bottom-4 left-4 right-4 bg-foreground text-background px-4 py-2 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-widest">{label}</span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-[1400px] px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-3">
            <p className="text-primary text-sm font-semibold tracking-widest">WORKS</p>
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-display">
              SELECTED <span className="text-primary">WORK</span> FROM<br />RECENT PROJECTS
            </h2>
            <p className="mt-6 text-sm text-muted-foreground max-w-xl">
              We bring brands to life by blending creativity with strategy. Our portfolio showcases designs that engage audiences and build connections, ensuring each brand resonates in its market.
            </p>
          </div>
          <div className="lg:col-span-3 flex lg:justify-end items-start">
            <button className="flex items-center gap-3">
              <span className="font-semibold text-sm tracking-widest">EXPLORE MORE</span>
              <span className="bg-primary text-primary-foreground p-3"><ArrowRight className="w-4 h-4" /></span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="md:row-span-2 md:col-span-1">
            <WorkCard src={phoneImg} label="MINIMAL AESTHETICS" />
          </div>
          <WorkCard src={archImg} label="MODERN ARCHITECTURE" />
          <WorkCard src={fashionImg} label="EDITORIAL FASHION" />
          <WorkCard src={workspaceImg} label="WORKSPACE INNOVATION" />
          <WorkCard src={geoImg} label="GEOMETRIC PATTERNS" />
          <WorkCard src={interiorImg} label="INTERIOR ELEGANCE" />
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  { n: "01", title: "BRAND IDENTITY", desc: "We craft distinctive brand identities that capture your essence and resonate with your audience.", tags: ["LOGO DESIGN", "VISUAL SYSTEMS", "BRAND GUIDELINES", "ART DIRECTION"] },
  { n: "02", title: "DIGITAL DESIGN", desc: "Creating seamless digital experiences that combine aesthetic excellence with functional precision.", tags: ["UI/UX DESIGN", "WEB DESIGN", "MOBILE APPS", "PROTOTYPING"], dark: true },
  { n: "03", title: "CREATIVE DIRECTION", desc: "Strategic creative leadership that transforms your vision into compelling visual narratives.", tags: ["CAMPAIGN STRATEGY", "CONTENT CREATION", "PHOTOGRAPHY", "VIDEO PRODUCTION"] },
  { n: "04", title: "DEVELOPMENT", desc: "Engineering performant, scalable web platforms with attention to every interaction detail.", tags: ["FRONTEND", "BACKEND", "CMS", "E-COMMERCE"] },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-muted">
      <div className="mx-auto max-w-[1400px] px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-3">
            <p className="text-primary text-sm font-semibold tracking-widest">WHAT WE DO</p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-display">
              SERVICES THAT MAKE A<br />LASTING <span className="text-primary">IMPACT</span>
            </h2>
            <p className="mt-6 text-sm text-muted-foreground max-w-2xl">
              With a passion for design excellence, we elevate brands by merging creativity with strategy. Our approach captivates audiences and fosters connections, ensuring lasting results.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {SERVICES.map((s) => (
            <div key={s.n} className={`grid grid-cols-1 lg:grid-cols-12 gap-6 p-8 border ${s.dark ? "bg-foreground text-background border-foreground" : "bg-card border-foreground/10"}`}>
              <div className="lg:col-span-1 text-primary font-semibold">{s.n}</div>
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl md:text-3xl">{s.title}</h3>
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

function CTA() {
  return (
    <section id="contact" className="py-32 bg-foreground text-background grid-bg">
      <div className="mx-auto max-w-[1400px] px-8 text-center">
        <p className="text-primary text-sm font-semibold tracking-widest mb-6">LET'S WORK TOGETHER</p>
        <h2 className="text-[clamp(3rem,9vw,9rem)] font-display">
          READY TO CREATE<br />SOMETHING <span className="text-primary">BOLD?</span>
        </h2>
        <button className="mt-12 bg-primary text-primary-foreground px-10 py-5 text-sm font-semibold tracking-widest hover:bg-primary/90 inline-flex items-center gap-4">
          START A PROJECT <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background/70 border-t border-background/10">
      <div className="mx-auto max-w-[1400px] px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <div className="font-display text-background text-xl">CREATIVE<span className="text-primary">.</span></div>
        <div>© 2026 CREATIVE STUDIO. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-6 text-xs tracking-widest">
          <a href="#">INSTAGRAM</a><a href="#">DRIBBBLE</a><a href="#">BEHANCE</a>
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
      <About />
      <Work />
      <Services />
      <CTA />
      <Footer />
    </main>
  );
}
