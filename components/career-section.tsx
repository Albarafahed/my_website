"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  MapPin,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";

const certifications = [
  "SOLID Principles",
  "Secure Your APIs: JWT, Roles & Policies in ASP.NET Core",
  "Introduction to RESTful API",
  "Entity Framework Core Fundamentals",
  "Database Level 2 - Concepts & T-SQL",
  "Data Structures Level 2 in C#",
];

const careerItems = [
  {
    label: "Project experience",
    title: ".NET Backend Developer",
    organization: "Independent & Academic Projects",
    period: "Oct 2025 – Present",
    mode: "Remote",
    description:
      "Developing academic and independent backend projects with C#, .NET, ASP.NET Core Web API, EF Core, ADO.NET, and SQL Server. Practical work includes Clean Architecture, SOLID, JWT authentication, role- and ownership-based authorization, BCrypt, rate limiting, audit logging, and automated testing with xUnit and Moq.",
    icon: BriefcaseBusiness,
    number: "01",
  },
  {
    label: "Education",
    title: "Bachelor of Information Technology",
    organization: "Al-Jazeera University",
    period: "Jul 2023 – Expected Feb 2027",
    mode: "Undergraduate",
    description:
      "Pursuing a bachelor's degree in Information Technology, supported by hands-on software projects and focused learning in backend development, databases, and software engineering.",
    icon: GraduationCap,
    number: "02",
  },
];

export function CareerSection({ isReady }: { isReady: boolean }) {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-0 pb-24 sm:px-8">
      <SectionHeading
        eyebrow="Experience & education"
        title="The foundation behind my work."
        description="A concise overview of my project experience, academic background, and continued professional learning."
      />

      <div className="career-timeline mt-12 grid gap-5 lg:grid-cols-2" aria-busy={!isReady}>
        {!isReady ? careerItems.map((item) => (
          <div key={item.number} className="career-card skeleton-card h-full overflow-hidden rounded-2xl p-6 sm:p-8" aria-hidden="true">
            <div className="flex items-start justify-between"><span className="skeleton-block size-12 rounded-2xl" /><span className="skeleton-block h-3 w-7 rounded" /></div>
            <div className="mt-8 space-y-3"><span className="skeleton-block block h-3 w-32" /><span className="skeleton-block block h-7 w-3/4" /><span className="skeleton-block block h-4 w-1/2" /></div>
            <div className="my-5 flex gap-4 border-y py-4"><span className="skeleton-block h-3 w-28" /><span className="skeleton-block h-3 w-20" /></div>
            <div className="space-y-2"><span className="skeleton-block block h-3 w-full" /><span className="skeleton-block block h-3 w-full" /><span className="skeleton-block block h-3 w-4/5" /></div>
          </div>
        )) : careerItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="h-full"
            >
              <Card className="career-card group relative h-full overflow-hidden p-6 sm:p-8">
                <div className="career-card-accent" aria-hidden="true" />
                <div className="flex items-start justify-between gap-4">
                  <div className="career-icon-wrap grid size-12 shrink-0 place-items-center rounded-2xl">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className="career-index font-mono text-xs font-semibold tracking-[0.18em]">
                    {item.number}
                  </span>
                </div>

                <p className="career-card-label section-eyebrow text-xs font-bold uppercase tracking-[0.22em] text-cyan">
                  {item.label}
                </p>
                <h3 className="career-card-title text-xl font-bold leading-snug text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-slate-200">
                  {item.organization}
                </p>

                <div className="career-meta mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y py-4 text-xs font-medium">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={14} />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={14} />
                    {item.mode}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {item.description}
                </p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-cyan">
              Continuous learning
            </p>
            <h3 className="mt-2 flex items-center gap-3 text-2xl font-bold tracking-[-0.03em] text-[#1F2933]">
              <Award size={23} className="text-cyan" />
              Selected certifications
            </h3>
            <p className="mt-2 text-sm text-slate-400">Programming Advices</p>
          </div>
          <span className="career-count rounded-full px-3 py-1.5 text-xs font-semibold">
            {certifications.length} completed courses
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-busy={!isReady}>
          {!isReady ? certifications.map((_, index) => (
            <div key={index} className="certification-chip flex min-h-[76px] items-center gap-3 rounded-xl px-4 py-3.5" aria-hidden="true">
              <span className="skeleton-block size-9 shrink-0 rounded-lg" /><span className="skeleton-block h-4 flex-1 rounded" />
            </div>
          )) : certifications.map((certification, index) => (
            <motion.div
              key={certification}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.045 }}
              className="h-full"
            >
              <div className="certification-chip flex h-full min-h-[76px] items-center gap-3 rounded-xl px-4 py-3.5">
                <span className="certification-number grid size-9 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium leading-6 text-slate-200">
                  {certification}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
