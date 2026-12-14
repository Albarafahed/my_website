"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github, Layers3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const collections = {
  ui: {
    title: "Flutter UI Projects",
    description: "A collection of Flutter applications focused on modern user interface design and mobile UI development.",
    focus: ["Flutter Widgets", "UI/UX Implementation", "Responsive Design", "Custom Components"],
    projects: [
      { title: "Modern UI", description: "A modern Flutter interface project focusing on clean UI design, responsive layouts, and Flutter widgets.", repository: "https://github.com/Albarafahed/Modern-UI-Flutter", technologies: ["Flutter", "Dart", "Responsive UI"] },
      { title: "Smart Home UI", description: "A smart home mobile interface featuring a modern dashboard, custom widgets, and interactive components.", repository: "https://github.com/Albarafahed/Smart-Home-UI-Flutter-", technologies: ["Flutter", "Dart", "Custom Widgets"] },
      { title: "ImageLab", description: "A Flutter application for image-related user interface experiments.", repository: "https://github.com/Albarafahed/ImageLab", technologies: ["Flutter", "Dart", "Image UI"] },
    ],
  },
  games: {
    title: "Flutter Games",
    description: "A collection of interactive mobile games developed using Flutter and Dart.",
    focus: ["State Management Basics", "User Interaction", "Game Logic", "Flutter Animations"],
    projects: [
      { title: "XO Game", description: "A classic Tic Tac Toe game.", repository: "https://github.com/Albarafahed/XO-Game-Flutter", technologies: ["Flutter", "Dart", "Game Logic"] },
      { title: "Memory Math Game", description: "An educational memory game.", repository: "https://github.com/Albarafahed/Memory-Math-Game-Flutter", technologies: ["Flutter", "Dart", "Memory Game"] },
      { title: "Rock Paper Scissors", description: "A simple interactive Rock Paper Scissors game.", repository: "https://github.com/Albarafahed/Rock-Paper-Scissors-Game-Flutter", technologies: ["Flutter", "Dart", "User Interaction"] },
    ],
  },
  apps: {
    title: "Flutter Applications",
    description: "Practical Flutter applications focused on real-world usage and everyday workflows.",
    focus: ["Dart Programming", "Flutter Development", "Application Structure", "Mobile UI Development"],
    projects: [
      { title: "BMI Calculator", description: "A mobile application for calculating Body Mass Index (BMI).", repository: "https://github.com/Albarafahed/BMI-Calculator-Flutter", technologies: ["Flutter", "Dart", "Material Design"] },
      { title: "Event Manager", description: "An application for managing and organizing events.", repository: "https://github.com/Albarafahed/Event-Manger-Flutter", technologies: ["Flutter", "Dart", "Event Organization"] },
    ],
  },
} as const;

type CollectionKey = keyof typeof collections;

export function generateStaticParams() {
  return Object.keys(collections).map((collection) => ({ collection }));
}

export default function FlutterCollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  // Next.js resolves route params asynchronously; this page is kept server-compatible by the route wrapper.
  return <CollectionContent params={params} />;
}

async function CollectionContent({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  if (!Object.prototype.hasOwnProperty.call(collections, collection)) {
    return (
      <main className="mx-auto min-h-screen max-w-5xl px-5 py-12 sm:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-cyan"><ArrowLeft className="size-4" /> Back to projects</Link>
        <h1 className="mt-10 text-3xl font-bold text-white">Collection not found</h1>
      </main>
    );
  }

  const item = collections[collection as CollectionKey];

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-cyan">
        <ArrowLeft className="size-4" /> Back to all projects
      </Link>

      <header className="case-study-hero relative mt-9 overflow-hidden rounded-3xl border border-white/10 bg-[#0b193b] p-7 sm:p-10">
        <div aria-hidden="true" className="absolute -right-16 -top-20 size-64 rounded-full border border-cyan/10" />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan"><Layers3 className="size-4" /> Flutter Development / Collection</div>
          <h1 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">{item.title}</h1>
          <p className="mt-4 max-w-2xl leading-7 text-slate-300">{item.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{item.focus.map((skill) => <span key={skill} className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1.5 text-xs font-medium text-cyan">{skill}</span>)}</div>
        </div>
      </header>

      <section className="mt-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Collection</p><h2 className="mt-2 text-2xl font-bold text-white">Projects</h2></div>
          <span className="text-sm text-muted-foreground">{item.projects.length} projects</span>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {item.projects.map((project, index) => (
            <Card key={project.title} className="flex h-full flex-col border border-white/10 bg-white/[0.03] p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan/35 hover:shadow-cyan">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-cyan/10 font-mono text-sm font-bold text-cyan">{String(index + 1).padStart(2, "0")}</div>
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300">{technology}</span>)}</div>
              <Button asChild className="mt-6 w-full">
                <a href={project.repository} target="_blank" rel="noreferrer"><Github className="size-4" /> View on GitHub <ArrowUpRight className="ml-auto size-4" /></a>
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
