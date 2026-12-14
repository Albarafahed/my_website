"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Building2,
  Calculator,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Code2,
  ContactRound,
  Database,
  FilePenLine,
  Gamepad2,
  Github,
  GraduationCap,
  HeartPulse,
  IdCard,
  MonitorSmartphone,
  Pizza,
  Server,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

import type { Project, ProjectIcon } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const iconMap: Record<ProjectIcon, LucideIcon> = {
  id: IdCard,
  contacts: ContactRound,
  clinic: HeartPulse,
  building: Building2,
  pizza: Pizza,
  calculator: Calculator,
  notebook: FilePenLine,
  game: Gamepad2,
  code: Code2,
  terminal: TerminalSquare,
  database: Database,
  mobile: MonitorSmartphone,
  book: BookOpen,
  tasks: ClipboardList,
  medical: HeartPulse,
  brain: BrainCircuit,
  server: Server,
  graduation: GraduationCap,
};

const toneMap: Partial<Record<Project["category"], string>> = {
  "C# WinForms": "from-sky-400/20 via-cyan-400/10 to-transparent",
  Backend: "from-cyan-400/25 via-blue-500/10 to-transparent",
  "C++": "from-violet-500/25 via-blue-500/10 to-transparent",
  Frontend: "from-indigo-400/20 via-blue-500/10 to-transparent",
  "Full Stack": "from-cyan-400/20 via-teal-400/10 to-transparent",
  Games: "from-violet-400/20 via-indigo-500/10 to-transparent",
  Applications: "from-sky-400/20 via-indigo-500/10 to-transparent",
  "UI Projects": "from-sky-400/20 via-indigo-500/10 to-transparent",
  "AI & Machine Learning": "from-amber-300/20 via-sky-500/10 to-transparent",
  Automation: "from-amber-300/20 via-sky-500/10 to-transparent",
  "Python Applications": "from-amber-300/20 via-sky-500/10 to-transparent",
};

interface ProjectCardProps {
  project: Project;
  index: number;
  onDetails: (project: Project) => void;
}

export function ProjectCard({ project, index, onDetails }: ProjectCardProps) {
  const router = useRouter();
  const openProject = () => project.collectionHref ? router.push(project.collectionHref) : onDetails(project);
  const Icon = iconMap[project.icon] ?? CircleHelp;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.035, 0.18) }}
      className="project-card-wrap group"
      onClick={openProject}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProject();
        }
      }}
      tabIndex={0}
      aria-label={project.collectionHref ? `Open ${project.title} collection` : `Open details for ${project.title}`}
    >
      <Card className="project-card relative flex min-h-[500px] h-full flex-col overflow-hidden transition duration-300 group-hover:-translate-y-1 group-hover:border-cyan/35 group-hover:shadow-cyan">
        <div aria-hidden="true" className="project-card-image absolute inset-0" style={{ backgroundImage: `url("${project.image}")` }} />
        <div aria-hidden="true" className="project-card-image-shade absolute inset-0" />
        <div className={`project-preview relative z-10 flex h-48 items-center justify-center overflow-hidden ${toneMap[project.category] ?? "from-cyan-400/20 via-slate-400/10 to-transparent"}`}>
          <div aria-hidden="true" className="project-preview-wash absolute inset-0" />
          <div aria-hidden="true" className="absolute -right-10 -top-16 size-48 rounded-full border border-white/[0.07]" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-8 size-56 rounded-full border border-white/[0.06]" />
          <div className="project-icon-tile relative grid size-20 place-items-center rounded-3xl text-white transition duration-500 group-hover:scale-105">
            <Icon className="size-11" strokeWidth={1.6} />
          </div>
          <div className="project-category absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur">
            {(project.categories ?? [project.category]).join(" · ")}
          </div>
          {project.featured ? (
            <div className="project-featured absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur">
              Featured
            </div>
          ) : null}
        </div>

        <div className="project-card-content relative z-10 flex flex-1 flex-col p-5">
          <h3 className="text-xl font-bold tracking-[-0.02em] text-white">{project.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.description}</p>

          {project.featured ? (
            <ul className="mt-4 grid gap-2">
              {project.highlights.slice(0, 2).map((item) => (
                <li key={item} className="flex gap-2 text-xs leading-5 text-muted-foreground">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((technology) => (
              <span key={technology} className="project-tech rounded-md px-2.5 py-1 text-[11px] font-medium">
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-2 pt-6">
            {project.collectionHref ? (
              <Button asChild variant="outline" size="sm" className="project-github-button flex-1">
                <Link href={project.collectionHref} onClick={(event) => event.stopPropagation()}>
                  <ArrowUpRight className="size-3.5" />
                  Explore collection
                </Link>
              </Button>
            ) : project.repository ? (
              <Button asChild variant="outline" size="sm" className="project-github-button flex-1">
                <a href={project.repository} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} aria-label={`Open ${project.title} on GitHub`}>
                  <Github className="size-3.5" />
                  GitHub
                  <ArrowUpRight className="ml-auto size-3.5" />
                </a>
              </Button>
            ) : (
              <span className="flex-1 rounded-lg border border-dashed border-white/10 px-3 py-2 text-center text-[11px] text-muted-foreground">
                No repository linked
              </span>
            )}
            {project.featured ? (
              <Button asChild size="sm" className="case-study-button">
                <Link href={`/projects/${project.slug}`} onClick={(event) => event.stopPropagation()}>
                  Case Study
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </Button>
            ) : project.collectionHref ? (
              <Button variant="ghost" size="sm" className="details-button" onClick={(event) => { event.stopPropagation(); onDetails(project); }} aria-label={`View ${project.title} details`}>
                Details
                <ChevronRight className="size-3.5" />
              </Button>
            ) : (
              <Button variant="ghost" size="sm" className="details-button" onClick={(event) => { event.stopPropagation(); onDetails(project); }} aria-label={`View ${project.title} details`}>
                Details
                <ChevronRight className="size-3.5" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.article>
  );
}
