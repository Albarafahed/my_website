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
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { ProjectCard } from "@/components/project-card";
import { CareerSection } from "@/components/career-section";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { profile } from "@/data/profile";
import { projectCategoryGroups, projects, type Project, type ProjectCategory } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { socialLinks } from "@/data/social";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const journey = [
  "Programming Fundamentals",
  "Desktop Applications",
  "SQL Server",
  "ADO.NET",
  "ASP.NET Core Web API",
  "Entity Framework Core",
  "API Security",
  "SOLID Principles",
  "Frontend Web Development",
];

function ExternalLink({ href, children, className, "aria-label": ariaLabel, title }: { href: string; children: ReactNode; className?: string; "aria-label"?: string; title?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} aria-label={ariaLabel} title={title}>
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="site-header sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav aria-label="Main navigation" className="site-nav mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-3 sm:px-5">
        <Link href="#top" className="site-brand flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-[-0.02em]" onClick={() => setIsOpen(false)}>
          <span className="site-brand-mark grid size-9 place-items-center rounded-xl font-mono text-xs font-bold">AF</span>
          <span className="site-brand-name">albara.dev</span>
        </Link>

        <div className="site-nav-links hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav-link rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 lg:block">
          <Button asChild size="sm" className="petrol-button nav-connect-button">
            <Link href="#contact">Let&apos;s Connect <ArrowRight className="size-3.5" /></Link>
          </Button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="mobile-menu-button grid size-10 shrink-0 place-items-center rounded-xl lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mobile-nav mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-3 lg:hidden"
          >
            <div className="grid gap-1.5">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="site-nav-link mobile-nav-link flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav-index font-mono text-[10px]">0{index + 1}</span>
                </Link>
              ))}
            </div>
            <div className="mt-3 border-t border-[#D5DADD] pt-3">
              <Button asChild size="sm" className="petrol-button w-full justify-center">
                <Link href="#contact" onClick={() => setIsOpen(false)}>Let&apos;s Connect <ArrowRight className="size-3.5" /></Link>
              </Button>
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
                <p className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">.NET Backend Developer</p>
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
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-0 pb-24 sm:px-8">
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
function Skills({ isReady }: { isReady: boolean }) {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-0 pb-24 sm:px-8">
      <SectionHeading eyebrow="Skills" title="A backend-first toolkit." description="Practical backend capabilities demonstrated across API and desktop projects — from architecture and database design to authentication, authorization, and testing." />
      <div className="mt-14 grid gap-5 sm:grid-cols-2" aria-busy={!isReady}>
        {!isReady ? skillGroups.map((group, index) => (
          <div key={index} className="skill-card skeleton-card h-full rounded-2xl border p-6 sm:p-7" aria-hidden="true">
            <div className="flex items-start justify-between gap-6"><div className="min-w-0 flex-1 space-y-3"><span className="skeleton-block block h-6 w-2/3" /><span className="skeleton-block block h-4 w-full" /><span className="skeleton-block block h-4 w-4/5" /></div><span className="skeleton-block size-11 shrink-0 rounded-xl" /></div>
            <div className="mt-6 flex flex-wrap gap-2">{group.skills.slice(0, 5).map((_, chip) => <span key={chip} className="skeleton-block h-7 w-16 rounded-lg" />)}</div>
          </div>
        )) : skillGroups.map((group, index) => {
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
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    dialogRef.current?.querySelector<HTMLElement>("[data-dialog-close]")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="project-dialog-backdrop fixed inset-0 z-50 grid place-items-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.2 }}
            className="project-dialog w-full max-w-xl overflow-hidden rounded-3xl bg-white text-slate-700 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            tabIndex={-1}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">
                {(project.categories ?? [project.category]).join(" · ")}
              </span>
              <button
                type="button"
                data-dialog-close
                className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <h3 id="project-title" className="text-2xl font-bold tracking-[-0.03em] text-slate-900">
                {project.title}
              </h3>
              <p className="mt-4 leading-7 text-slate-600">{project.description}</p>
              <div className="mt-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Highlights</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                      <Check className="mt-1 size-3.5 shrink-0 text-cyan" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.repository ? (
                  <Button asChild>
                    <ExternalLink href={project.repository}>
                      <Github className="size-4" />
                      Open repository
                      <ArrowUpRight className="size-4" />
                    </ExternalLink>
                  </Button>
                ) : null}
                <Button variant="outline" onClick={onClose}>Close</Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Projects({ isReady }: { isReady: boolean }) {
  const [categoryGroup, setCategoryGroup] = useState<string | "all">("all");
  const [subcategory, setSubcategory] = useState<ProjectCategory | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeProjectDialog = useCallback(() => setSelectedProject(null), []);
  const activeGroup = projectCategoryGroups.find((group) => group.id === categoryGroup);
  const visibleSubcategories = activeGroup?.categories ?? [];
  const filteredProjects = useMemo(() => {
    const matches = projects.filter((project) => {
      const projectCategories: readonly string[] = project.categories ?? [project.category];
      if (categoryGroup === "all") return !subcategory || projectCategories.includes(subcategory);
      if (!activeGroup || !projectCategories.some((item) => (activeGroup.categories as readonly string[]).includes(item))) return false;
      return !subcategory || projectCategories.includes(subcategory);
    });

    const projectPriorityByGroup: Record<string, readonly string[]> = {
      web: [
        "enterprise-inventory-analytics",
        "tvet-licensing-system",
        "contacts-management-api",
        "student-management-api",
      ],
      desktop: [
        "enterprise-inventory-analytics",
        "tvet-licensing-system",
        "dvld-system",
        "clinic-management",
        "contacts-management-api",
      ],
    };
    const priority = projectPriorityByGroup[categoryGroup];
    if (!priority) return matches;

    return [...matches].sort((a, b) => {
      const aPriority = priority.indexOf(a.slug);
      const bPriority = priority.indexOf(b.slug);
      return (aPriority < 0 ? priority.length : aPriority) - (bPriority < 0 ? priority.length : bPriority);
    });
  }, [categoryGroup, subcategory, activeGroup]);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-0 pb-24 sm:px-8">
      <div className="projects-heading flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><SectionHeading eyebrow="Selected work" title="Projects built through practice." description="Explore the systems I am building, starting with my ongoing AI-powered inventory graduation project, followed by TVET licensing, contact management, and backend API work." /><div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-3 py-2 text-sm text-muted-foreground"><BriefcaseBusiness className="size-4 text-cyan" /><span>{projects.filter((project) => project.repository).length} linked repositories</span></div></div>
      <div className="mt-10 space-y-3">
        <div className="project-filters no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter projects by development area">
          <button type="button" aria-pressed={categoryGroup === "all"} onClick={() => { setCategoryGroup("all"); setSubcategory(null); }} className={`project-filter whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition ${categoryGroup === "all" ? "is-active border-cyan bg-cyan text-navy" : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-cyan/40 hover:text-white"}`}>All Projects</button>
          {projectCategoryGroups.map((group) => <button type="button" key={group.id} aria-pressed={categoryGroup === group.id} onClick={() => { setCategoryGroup(group.id); setSubcategory(null); }} className={`project-filter whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition ${categoryGroup === group.id ? "is-active border-cyan bg-cyan text-navy" : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-cyan/40 hover:text-white"}`}>{group.label}</button>)}
        </div>
        {categoryGroup !== "all" && visibleSubcategories.length > 0 ? <div className="project-subfilters no-scrollbar flex flex-wrap gap-2" role="group" aria-label="Filter projects by specialization">
          <button type="button" aria-pressed={subcategory === null} onClick={() => setSubcategory(null)} className={`project-filter whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${subcategory === null ? "is-active border-cyan bg-cyan text-navy" : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-cyan/40 hover:text-white"}`}>All {activeGroup?.label}</button>
          {visibleSubcategories.map((item) => <button type="button" key={item} aria-pressed={subcategory === item} onClick={() => setSubcategory(item)} className={`project-filter whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${subcategory === item ? "is-active border-cyan bg-cyan text-navy" : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-cyan/40 hover:text-white"}`}>{item}</button>)}
        </div> : null}
      </div>
      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-busy={!isReady}>
        {!isReady ? filteredProjects.slice(0, 3).map((project, index) => (
          <div key={index} className="project-card skeleton-card skeleton-card-dark min-h-[500px] overflow-hidden rounded-2xl" aria-hidden="true">
            <div className="skeleton-project-media relative flex h-48 items-center justify-center"><span className="skeleton-block size-20 rounded-3xl" /><span className="skeleton-block absolute left-3 top-3 h-6 w-20 rounded-full" /><span className="skeleton-block absolute right-3 top-3 h-5 w-16 rounded-full" /></div>
            <div className="space-y-4 p-5"><span className="skeleton-block block h-6 w-3/4" /><div className="space-y-2"><span className="skeleton-block block h-3.5 w-full" /><span className="skeleton-block block h-3.5 w-11/12" /><span className="skeleton-block block h-3.5 w-2/3" /></div><div className="flex flex-wrap gap-2">{project.technologies.slice(0, 4).map((_, chip) => <span key={chip} className="skeleton-block h-6 w-16 rounded-md" />)}</div><div className="flex gap-2 pt-6"><span className="skeleton-block h-9 flex-1 rounded-lg" /><span className="skeleton-block h-9 w-24 rounded-lg" /></div></div>
          </div>
        )) : filteredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} onDetails={setSelectedProject} />)}
      </motion.div>
      <ProjectDialog project={selectedProject} onClose={closeProjectDialog} />
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-0 pb-24 sm:px-8">
      <SectionHeading eyebrow="Learning journey" title="One focused step at a time." description="A progression from foundational programming and desktop applications to backend engineering, while expanding my skills in frontend web development." />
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
                {index === journey.length - 1 ? (
                  <span className="rounded-full border border-[#178499]/25 bg-[#178499]/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#178499]">
                    In Progress
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7B858A]">
                    Stage {String(index + 1).padStart(2, "0")}
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold leading-6 text-[#292F33]">{step}</p>
              <div className="absolute bottom-0 left-5 right-5 h-0.5 origin-left scale-x-0 bg-[#178499] transition-transform duration-200 group-hover:scale-x-100" />
            </Card>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#178499]/20 bg-[#178499]/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <span className="professional-goal-icon grid size-10 shrink-0 place-items-center rounded-xl bg-[#178499] text-white">
            <BriefcaseBusiness className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#292F33]">Professional goal</p>
            <p className="mt-1 text-sm text-[#59646A]">Seeking Remote Junior .NET Backend Developer Opportunities</p>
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
      className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-0 pb-24 sm:px-8"
    >
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#126C7D]">
          Contact
        </p>
        <h2 className="text-balance text-3xl font-bold tracking-[-0.045em] text-[#292F33] sm:text-5xl">
          Let&apos;s build something useful.
        </h2>
        <p className="mt-4 text-base leading-7 text-[#505A60]">
          Have a project, an opportunity, or a technical conversation in mind?
          I&apos;d be glad to connect.
        </p>
      </div>

      <Card className="contact-panel contact-icons-panel relative overflow-hidden p-8 sm:p-12">
        <div className="contact-panel-glow absolute -right-20 -top-24 size-80 rounded-full blur-3xl" />
        <div className="relative flex flex-col items-center gap-7">
          <span className="contact-availability inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
            <span className="size-2 rounded-full bg-white" />
            {profile.availability}
          </span>
          <div className="contact-icon-links flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <ExternalLink href={profile.github} className="contact-icon-link" aria-label="GitHub" title="GitHub">
              <Github className="size-6" />
            </ExternalLink>
            <ExternalLink href={profile.linkedin} className="contact-icon-link" aria-label="LinkedIn" title="LinkedIn">
              <Linkedin className="size-6" />
            </ExternalLink>
            <ExternalLink href="mailto:alharissyalbara@gmail.com" className="contact-icon-link" aria-label="Email" title="Email">
              <Mail className="size-6" />
            </ExternalLink>
            <ExternalLink href="https://wa.me/967774559799" className="contact-icon-link" aria-label="WhatsApp" title="WhatsApp">
              <MessageCircle className="size-6" />
            </ExternalLink>
            <ExternalLink href="tel:+967774559799" className="contact-icon-link" aria-label="Phone" title="Phone">
              <Phone className="size-6" />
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
    const updateVisibility = () => {
      const footerTop = document.querySelector("footer")?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      setVisible(window.scrollY > 480 && footerTop > window.innerHeight - 96);
    };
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
          className="back-to-top fixed bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] right-5 z-40 grid size-12 place-items-center rounded-2xl border shadow-lg backdrop-blur sm:right-7"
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
  return <footer className="border-t border-white/10 px-6 py-8 sm:px-8"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"><p className="text-sm text-muted-foreground">Designed &amp; Developed by <span className="font-semibold">Albara Fahed Alharissy</span> <span className="whitespace-nowrap">© {new Date().getFullYear()}</span></p><div className="flex items-center gap-4">{socialLinks.map((social) => { const Icon = social.icon; return <ExternalLink key={social.label} href={social.href} className="text-muted-foreground transition hover:text-cyan"><Icon className="size-4" aria-label={social.label} /></ExternalLink>; })}</div></div></footer>;
}

export function Portfolio() {
  const [isReady, setIsReady] = useState(false);
  useEffect(() => { setIsReady(true); }, []);
  return <><Background /><Navbar /><main><Hero /><About /><Skills isReady={isReady} /><CareerSection isReady={isReady} /><Projects isReady={isReady} /><Journey /><Contact /></main><BackToTop /><Footer /></>;
}
