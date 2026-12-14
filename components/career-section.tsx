"use client";

import { motion } from "framer-motion";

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

export function CareerSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-8">
      <SectionHeading
        eyebrow="Experience & education"
        title="Learning through focused project work."
        description="A clear record of independent, academic, and structured learning — with project work presented separately from paid employment."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <Card className="career-card h-full p-6 sm:p-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-cyan">Project experience</p>
            <h3 className="mt-4 text-xl font-bold text-white">.NET Backend Developer</h3>
            <p className="mt-1 text-sm font-semibold text-slate-200">Independent & Capstone Projects</p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">Oct 2025 – Present <span aria-hidden="true">·</span> Remote</p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Building and documenting backend-focused academic and independent projects with C#, .NET, ASP.NET Core Web API, EF Core, ADO.NET, and SQL Server. Practical work covers Clean Architecture, SOLID, JWT access and refresh tokens, role- and ownership-based authorization, BCrypt, rate limiting, audit logging, and automated testing with xUnit and Moq.
            </p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: 0.08 }}>
          <Card className="career-card h-full p-6 sm:p-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-cyan">Education</p>
            <h3 className="mt-4 text-xl font-bold text-white">Bachelor of Information Technology</h3>
            <p className="mt-1 text-sm font-semibold text-slate-200">Al-Jazeera University</p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">Jul 2023 – Expected Feb 2027</p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Undergraduate study in Information Technology, supported by practical software projects and focused backend development training.
            </p>
          </Card>
        </motion.div>
      </div>

      <div className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-cyan">Key certifications</p>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white">Programming Advices</h3>
          </div>
          <p className="text-xs text-muted-foreground">Selected completed courses</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, index) => (
            <motion.div key={certification} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.04 }}>
              <div className="certification-chip flex h-full min-h-16 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-cyan/10 font-mono text-xs font-bold text-cyan">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium leading-6 text-slate-200">{certification}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
