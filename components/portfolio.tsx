"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Sparkles,
  X,
  MessageCircle,
} from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { projectCategories, projects, type Project, type ProjectCategory } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { socialLinks } from "@/data/social";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const journey = [
  "Programming",
  "Desktop Applications",
  "SQL Server",
  "ADO.NET",
  "ASP.NET Core",
  "Entity Framework Core",
];

function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

function Background() {
  return (
    <div aria-hidden="true" className="site-background pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid bg-[length:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_74%)]" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="orb orb-three" />

    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <nav className="site-nav mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-5">
        <Link href="#top" className="site-brand flex items-center gap-2 text-sm font-bold tracking-[-0.02em]" onClick={() => setIsOpen(false)}>
          <span className="grid size-8 place-items-center rounded-lg bg-cyan font-mono text-xs text-navy">AF</span>
          <span>albara.dev</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav-link rounded-lg px-3 py-2 text-sm transition">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button asChild size="sm" className="petrol-button">
            <Link href="#contact">Let&apos;s connect <ArrowRight className="size-3.5" /></Link>
          </Button>
        </div>

        <button className="mobile-menu-button grid size-9 place-items-center rounded-lg lg:hidden" onClick={() => setIsOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={isOpen}>
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {isOpen ? (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mobile-nav mx-auto max-w-6xl overflow-hidden rounded-b-2xl px-4 pb-4 lg:hidden">
            <div className="grid gap-1 pt-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="site-nav-link rounded-lg px-3 py-2.5 text-sm" onClick={() => setIsOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section relative mx-auto flex min-h-[calc(100svh-88px)] max-w-6xl items-center px-6 pb-16 pt-16 sm:px-8 lg:pb-24 lg:pt-20">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-cyan">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-cyan" /></span>
            {profile.availability}
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.62, delay: 0.08 }} className="hero-title max-w-3xl text-balance text-5xl font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Albara Fahed <span className="text-gradient">Alharissy</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.14 }} className="mt-6 font-mono text-sm font-bold uppercase tracking-[0.12em] text-cyan sm:text-base">
            {profile.role}
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.22 }} className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
            {profile.headline}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.32 }} className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="petrol-button">
              <a href={profile.cvPath} download><Download className="size-4" />Download CV</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">View Projects <ArrowRight className="size-4" /></Link>
            </Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.46 }} className="mt-9 flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <ExternalLink key={social.label} href={social.href} className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-muted-foreground transition hover:-translate-y-0.5 hover:border-cyan/45 hover:bg-cyan/10 hover:text-cyan" >
                  <Icon className="size-4" aria-label={social.label} />
                </ExternalLink>
              );
            })}
            <span className="ml-2 h-5 w-px bg-white/15" />
            <a href="#contact" className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-white"><Mail className="size-4" />Contact</a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="hero-portrait relative mx-auto w-full max-w-md lg:ml-auto">
          <motion.div animate={{ y: [-7, 7, -7], rotate: [-1, 1, -1] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="hero-portrait-frame relative aspect-[.92] rounded-[2rem] p-2.5 shadow-cyan-lg sm:aspect-square">
            <div className="hero-portrait-glow absolute inset-0 rounded-[2rem]" />
            <div className="hero-portrait-image relative h-full overflow-hidden rounded-[1.55rem]">
              <Image src={profile.avatar} alt={`Profile photo of ${profile.name}`} fill priority sizes="(max-width: 768px) 90vw, 450px" className="object-cover object-top" />
              <div className="hero-portrait-shade absolute inset-0" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-cyan">Engineering reliable systems</p>
                <p className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">Junior .NET Developer</p>
              </div>
            </div>
          </motion.div>
          <div className="hero-float-mark absolute -bottom-4 -left-4 grid size-16 place-items-center rounded-2xl text-cyan shadow-cyan backdrop-blur"><Sparkles className="size-7" /></div>
          <div className="hero-note absolute -right-4 top-1/4 rounded-xl px-4 py-3 text-xs font-medium shadow-cyan backdrop-blur"><span className="mr-2 text-cyan">01</span> Build with intent</div>
        </motion.div>
      </div>
      <Link href="#about" aria-label="Scroll to about section" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition hover:text-cyan sm:flex sm:flex-col sm:items-center sm:gap-2"><span className="text-[10px] font-bold uppercase tracking-[0.18em]">Explore</span><ArrowDown className="size-4 animate-bounce" /></Link>
    </section>
  );
}

function About() {
  const highlights = ["C# / .NET backend developer", "Clean Architecture & API security", "SQL Server & data-access design"];
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-8">
      <SectionHeading eyebrow="About" title="Intentional software, engineered to last." />
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} className="relative w-full max-w-sm">
          <Card className="profile-card relative overflow-hidden p-6 shadow-cyan">
            <div className="absolute right-0 top-0 size-40 translate-x-1/3 -translate-y-1/3 rounded-full border border-cyan/20" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">Developer profile</p>
            <div className="mt-8 grid gap-5">
              {highlights.map((item, index) => (
                <div key={item} className="flex items-center gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-cyan/20 bg-cyan/10 font-mono text-xs font-bold text-cyan">0{index + 1}</span>
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-white/10 pt-5"><span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground"><span className="size-2 rounded-full bg-cyan" /> {profile.location}</span></div>
          </Card>
        </motion.div>
        <div className="min-w-0">
          <p className="max-w-2xl text-pretty leading-8 text-muted-foreground">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Structured code", "Layered architecture", "Practical systems"].map((item) => <span key={item} style={{ backgroundColor: "#178499", borderColor: "#178499", color: "#FFFFFF" }} className="hero-value-chip rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5">{item}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-8">
      <SectionHeading eyebrow="Skills" title="A backend-first toolkit." description="Practical backend capabilities demonstrated across API and desktop projects — from architecture and database design to authentication, authorization, and testing." />
      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;
          return (
            <motion.div key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }}>
              <Card className="skill-card h-full p-6 transition hover:-translate-y-1 hover:border-cyan/30 hover:shadow-cyan sm:p-7">
                <div className="flex items-start justify-between gap-6"><div><h3 className="text-xl font-bold tracking-[-0.025em] text-white">{group.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{group.description}</p></div><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan"><Icon className="size-5" /></span></div>
                <div className="mt-6 flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="skill-tag rounded-lg px-2.5 py-1.5 text-xs font-medium">{skill}</span>)}</div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="project-dialog-backdrop fixed inset-0 z-50 grid place-items-center p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="project-title" onMouseDown={onClose}>
          <motion.div initial={{ opacity: 0, scale: 0.96, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 18 }} transition={{ duration: 0.2 }} onMouseDown={(event) => event.stopPropagation()} className="project-dialog w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5"><span className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">{project.category}</span><button className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-white/[0.08] hover:text-white" onClick={onClose} aria-label="Close project details"><X className="size-5" /></button></div>
            <div className="p-6 sm:p-8"><h3 id="project-title" className="text-2xl font-bold tracking-[-0.03em] text-white">{project.title}</h3><p className="mt-4 leading-7 text-muted-foreground">{project.description}</p>
              <div className="mt-7"><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Highlights</p><ul className="mt-4 grid gap-3 sm:grid-cols-2">{project.highlights.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-slate-300"><Check className="mt-1 size-3.5 shrink-0 text-cyan" />{item}</li>)}</ul></div><div className="mt-8 flex flex-wrap gap-3">{project.repository ? <Button asChild><ExternalLink href={project.repository}><Github className="size-4" />Open repository <ArrowUpRight className="size-4" /></ExternalLink></Button> : null}<Button variant="outline" onClick={onClose}>Close</Button></div></div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Projects() {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filteredProjects = useMemo(() => category === "All" ? projects : projects.filter((project) => project.category === category), [category]);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-8">
      <div className="projects-heading flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><SectionHeading eyebrow="Selected work" title="Projects built through practice." description="Start with my Contacts Management API, then explore the backend and desktop systems where I apply .NET, SQL Server, layered architecture, and API security." /><div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-3 py-2 text-sm text-muted-foreground"><BriefcaseBusiness className="size-4 text-cyan" /><span>{projects.filter((project) => project.repository).length} linked repositories</span></div></div>
      <div className="project-filters no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2">{projectCategories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`project-filter whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition ${category === item ? "is-active border-cyan bg-cyan text-navy" : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-cyan/40 hover:text-white"}`}>{item}</button>)}</div>
      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filteredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} onDetails={setSelectedProject} />)}</motion.div>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-8">
      <SectionHeading eyebrow="Learning journey" title="One focused step at a time." description="A progression from foundational programming to building backend systems that solve practical problems." />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {journey.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
          >
            <Card className="group relative flex h-full min-h-36 flex-col overflow-hidden border border-[#D5DADD] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#178499]/50 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <span className="journey-stage-number grid size-10 place-items-center rounded-xl bg-[#178499] font-mono text-sm font-bold text-white shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7B858A]">
                  Stage {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="text-sm font-semibold leading-6 text-[#292F33]">{step}</p>
              <div className="absolute bottom-0 left-5 right-5 h-0.5 origin-left scale-x-0 bg-[#178499] transition-transform duration-200 group-hover:scale-x-100" />
            </Card>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#178499]/20 bg-[#178499]/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#178499] text-white">
            <BriefcaseBusiness className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#292F33]">Professional goal</p>
            <p className="mt-1 text-sm text-[#59646A]">Seeking a Remote Junior .NET Role</p>
          </div>
        </div>
        <span className="w-fit rounded-full border border-[#178499]/25 bg-white px-3 py-1 text-xs font-semibold text-[#178499]">Open to opportunities</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-8"
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#126C7D]">
          Contact
        </p>
        <h2 className="text-balance text-3xl font-bold tracking-[-0.045em] text-[#292F33] sm:text-5xl">
          Let&apos;s build something useful.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-[#505A60]">
          Have a project, an opportunity, or a technical conversation in mind?
          I&apos;d be glad to connect and discuss how I can contribute.
        </p>
      </div>

      <Card className="contact-panel contact-panel-redesign relative overflow-hidden p-6 sm:p-9">
        <div className="contact-panel-glow absolute -right-20 -top-24 size-80 rounded-full blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-12">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <span className="contact-availability inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
                <span className="size-2 rounded-full bg-white" />
                {profile.availability}
              </span>
              <h3 className="mt-6 text-2xl font-bold tracking-[-0.035em] text-[#292F33] sm:text-3xl">
                Open to meaningful opportunities.
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#505A60]">
                I&apos;m looking to contribute as a Junior C#/.NET Backend
                Developer, keep learning from an engineering team, and build
                dependable software that solves real problems.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="petrol-button">
                <a href={profile.cvPath} download>
                  <Download className="size-4" />
                  Download CV
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="contact-secondary-button">
                <ExternalLink href={profile.github}>
                  <Github className="size-4" />
                  View GitHub
                  <ArrowUpRight className="size-4" />
                </ExternalLink>
              </Button>
            </div>
          </div>

          <div className="contact-methods grid gap-3 sm:grid-cols-2">
            <ExternalLink href={profile.github} className="contact-link">
              <span className="contact-icon grid size-11 shrink-0 place-items-center rounded-xl">
                <Github className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[#657078]">GitHub</span>
                <span className="mt-1 block truncate text-sm font-semibold text-[#292F33]">@Albarafahed</span>
              </span>
              <ArrowUpRight className="contact-arrow ml-auto size-4 shrink-0" />
            </ExternalLink>

            <ExternalLink href={profile.linkedin} className="contact-link">
              <span className="contact-icon grid size-11 shrink-0 place-items-center rounded-xl">
                <Linkedin className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[#657078]">LinkedIn</span>
                <span className="mt-1 block truncate text-sm font-semibold text-[#292F33]">albara-csharp-developer</span>
              </span>
              <ArrowUpRight className="contact-arrow ml-auto size-4 shrink-0" />
            </ExternalLink>

            <ExternalLink href="mailto:alharissyalbara@gmail.com" className="contact-link">
              <span className="contact-icon grid size-11 shrink-0 place-items-center rounded-xl">
                <Mail className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[#657078]">Email</span>
                <span className="mt-1 block truncate text-sm font-semibold text-[#292F33]">alharissyalbara@gmail.com</span>
              </span>
              <ArrowUpRight className="contact-arrow ml-auto size-4 shrink-0" />
            </ExternalLink>

            <ExternalLink href="https://wa.me/967774559799" className="contact-link">
              <span className="contact-icon grid size-11 shrink-0 place-items-center rounded-xl">
                <MessageCircle className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[#657078]">WhatsApp</span>
                <span className="mt-1 block text-sm font-semibold text-[#292F33]">+967 774 559 799</span>
              </span>
              <ArrowUpRight className="contact-arrow ml-auto size-4 shrink-0" />
            </ExternalLink>

            <ExternalLink href="tel:+967774559799" className="contact-link sm:col-span-2">
              <span className="contact-icon grid size-11 shrink-0 place-items-center rounded-xl">
                <Phone className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[#657078]">Phone</span>
                <span className="mt-1 block text-sm font-semibold text-[#292F33]">+967 774 559 799</span>
              </span>
              <ArrowUpRight className="contact-arrow ml-auto size-4 shrink-0" />
            </ExternalLink>
          </div>
        </div>
      </Card>
    </section>
  );
}
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 480);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          whileHover={{ y: -3, scale: 1.04 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="back-to-top fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-2xl border shadow-lg backdrop-blur sm:bottom-7 sm:right-7"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowDown className="size-5 rotate-180" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

function Footer() {
  return <footer className="border-t border-white/10 px-6 py-8 sm:px-8"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"><p className="text-sm text-muted-foreground">Designed &amp; Developed by <span className="font-semibold">Albara Fahed Alharissy</span></p><div className="flex items-center gap-4">{socialLinks.map((social) => { const Icon = social.icon; return <ExternalLink key={social.label} href={social.href} className="text-muted-foreground transition hover:text-cyan"><Icon className="size-4" aria-label={social.label} /></ExternalLink>; })}<span className="text-xs text-slate-500">© {new Date().getFullYear()}</span></div></div></footer>;
}

export function Portfolio() {
  return <><Background /><Navbar /><main><Hero /><About /><Skills /><Projects /><Journey /><Contact /></main><BackToTop /><Footer /></>;
}
