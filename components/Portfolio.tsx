import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { type LucideIcon, Github, Linkedin, Mail, Globe, Cpu, Shield, Zap, BookOpen, Boxes, FileDown, Building2, BrainCircuit, Workflow } from 'lucide-react';
import ConciergeChat from './ConciergeChat';
import SolutionEstimator from './SolutionEstimator';
import { PROFILE, CASE_STUDIES, PROJECTS, EXPERIENCE, CERTS, TOOLING_PILLARS, ARCHITECTURE_PLAYBOOKS } from './portfolio-data';

const Chip: React.FC<React.PropsWithChildren> = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-slate-700/30 bg-slate-900/40 px-3 py-1 text-xs text-slate-200">{children}</span>
);

const Card: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/40 to-slate-950/60 p-5 shadow-xl shadow-black/30 backdrop-blur">
    {children}
  </div>
);

type SocialIcon = (typeof PROFILE.socials)[number]['icon'];
const SOCIAL_ICONS: Record<SocialIcon, LucideIcon> = { Github, Linkedin, Globe, Mail };

export default function Portfolio() {
  return (
    <div id="top" className="min-h-screen w-full bg-[radial-gradient(60%_80%_at_50%_-10%,rgba(56,189,248,0.25),transparent),radial-gradient(50%_60%_at_80%_10%,rgba(249,115,22,0.18),transparent)] text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <Image
              src={PROFILE.avatar}
              alt={`${PROFILE.name} portrait`}
              fill
              sizes="40px"
              priority
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-wider text-slate-300">AI Architect</p>
            <h1 className="text-lg font-semibold">{PROFILE.name}</h1>
          </div>
        </div>
        <nav className="hidden gap-6 md:flex">
          {PROFILE.socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.icon] ?? Globe;
            return (
              <a key={s.label} href={s.href} className="flex items-center gap-2 text-sm text-slate-300 hover:text-white" target="_blank" rel="noreferrer">
                <Icon className="h-4 w-4" /> {s.label}
              </a>
            );
          })}
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-6 pt-2">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">{PROFILE.title}</h2>
            <p className="mt-4 max-w-3xl text-lg text-slate-300">{PROFILE.blurb}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-900/30">
                <Zap className="h-4 w-4" /> Hire me
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">
                <Boxes className="h-4 w-4" /> View work
              </a>
              <a href="#resume" className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">
                <FileDown className="h-4 w-4" /> Resume
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.tags.map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mx-auto flex h-72 w-72 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-3 shadow-2xl shadow-slate-900/50"
          >
            <Image
              src={PROFILE.avatar}
              alt={`${PROFILE.name} portrait`}
              fill
              sizes="288px"
              className="rounded-2xl object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      <section id="philosophy" className="mx-auto max-w-6xl px-6 pb-6">
        <div className="mb-4 flex items-center gap-3">
          <BrainCircuit className="h-5 w-5 text-orange-400" />
          <h3 className="text-xl font-semibold">AI Architecture Philosophy</h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PROFILE.philosophy.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -6, scale: 1.01 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-lg shadow-black/20"
            >
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm text-slate-300">{item.summary}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <Cpu className="h-5 w-5 text-sky-400" />
          <h3 className="text-xl font-semibold">Selected Case Studies</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {CASE_STUDIES.map((cs) => (
            <Card key={cs.title}>
              <h4 className="text-lg font-semibold">{cs.title}</h4>
              <p className="mt-2 text-sm text-slate-300">{cs.summary}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {cs.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">{cs.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </Card>
          ))}
        </div>
      </section>

      <section id="playbooks" className="mx-auto max-w-6xl px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <Workflow className="h-5 w-5 text-sky-400" />
          <h3 className="text-xl font-semibold">Architecture Playbooks</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {ARCHITECTURE_PLAYBOOKS.map((playbook) => (
            <motion.div
              key={playbook.id}
              whileHover={{ y: -8, scale: 1.01 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-950/80 p-5 shadow-lg shadow-black/30"
            >
              <h4 className="text-base font-semibold">{playbook.title}</h4>
              <p className="mt-2 text-sm text-slate-300">{playbook.summary}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {playbook.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-orange-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="builds" className="mx-auto max-w-6xl px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <Building2 className="h-5 w-5 text-orange-400" />
          <h3 className="text-xl font-semibold">Products & Builds</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {PROJECTS.map((p) => (
            <Card key={p.name}>
              <h4 className="text-base font-semibold">{p.name}</h4>
              <p className="mt-2 text-sm text-slate-300">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </Card>
          ))}
        </div>
      </section>

      <section id="estimator" className="mx-auto max-w-6xl px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <Zap className="h-5 w-5 text-sky-400" />
          <h3 className="text-xl font-semibold">Estimate Your AI Rollout</h3>
        </div>
        <p className="mb-4 max-w-2xl text-sm text-slate-300">
          Describe the scale and compliance posture you need—this estimator mirrors how I scope GenAI programs before
          crafting proposals.
        </p>
        <SolutionEstimator />
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <Shield className="h-5 w-5 text-sky-400" />
          <h3 className="text-xl font-semibold">Experience</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {EXPERIENCE.map((e) => (
            <Card key={e.org}>
              <div className="flex items-center justify-between">
                <h4 className="text-base font-semibold">{e.role}</h4>
                <span className="text-xs text-slate-400">{e.time}</span>
              </div>
              <p className="text-sm text-slate-300">{e.org}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {e.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section id="tooling" className="mx-auto max-w-6xl px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <Cpu className="h-5 w-5 text-orange-400" />
          <h3 className="text-xl font-semibold">Tooling & Ops Backbone</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {TOOLING_PILLARS.map((pillar) => (
            <Card key={pillar.title}>
              <h4 className="text-base font-semibold text-white">{pillar.title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {pillar.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-2 inline-flex h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section id="learning" className="mx-auto max-w-6xl px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-orange-400" />
          <h3 className="text-xl font-semibold">Certifications & Learning</h3>
        </div>
        <Card>
          <div className="flex flex-wrap gap-2">{CERTS.map((c) => <Chip key={c}>{c}</Chip>)}</div>
        </Card>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-10">
        <Card>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-semibold">Let’s build something real</h3>
              <p className="mt-1 text-sm text-slate-300">Available for AI Architect roles, solutioning, and delivery. Pune/Remote.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm">
                <Mail className="h-4 w-4"/> {PROFILE.email}
              </a>
              <a href={PROFILE.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm">
                <Globe className="h-4 w-4"/> {PROFILE.website.replace('https://','')}
              </a>
              <a
                href="https://cal.com/manki-ai/strategy"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-900/40"
              >
                <Zap className="h-4 w-4" /> Book a strategy call
              </a>
            </div>
          </div>
        </Card>
      </section>

      <footer className="mx-auto max-w-6xl px-6 pb-10 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, Tailwind, and ❤️.</p>
      </footer>

      <ConciergeChat />
    </div>
  );
}
