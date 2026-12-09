import React, { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Github,
  Globe,
  Mail,
  Shield,
  Terminal,
} from 'lucide-react';
import { content, Lang } from './data/content';
import { PowSimulator } from './components/PowSimulator';
import { SecurityInspector } from './components/SecurityInspector';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const t = content[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold text-white">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>darren.hendarmin</span>
          </a>

          <nav className="flex items-center gap-5 text-sm text-slate-300">
            <a href="#projects" className="hidden hover:text-white sm:inline">
              {t.sections.projects}
            </a>
            <a href="#sandbox" className="hidden hover:text-white sm:inline">
              Sandbox
            </a>
            <a href="#experience" className="hidden hover:text-white sm:inline">
              {t.sections.experience}
            </a>
            <button
              onClick={() => setLang(lang === 'en' ? 'de' : 'en')}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-emerald-500/50"
              title="Switch Language (EN / DE)"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-400" />
              <span>{lang.toUpperCase()}</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-20 px-6 py-14">
        {/* Hero Section */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.availability}
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Stephanus Darren Hendarmin
            </h1>
            <p className="font-mono text-sm text-emerald-400 sm:text-base">{t.role}</p>
          </div>

          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t.heroBio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {t.ctaProjects}
            </a>
            <a
              href="#sandbox"
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
            >
              {t.ctaSandbox}
            </a>
            <a
              href="https://github.com/DarrenHendarmin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2.5 text-sm text-slate-300 transition hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="mailto:darren.hendarmin@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2.5 text-sm text-slate-300 transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white">{t.sections.projects}</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {t.projects.map((proj, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
              >
                <div className="space-y-3">
                  <div className="font-mono text-xs text-emerald-400">{proj.tag}</div>
                  <h3 className="text-lg font-semibold text-white">{proj.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="rounded-md bg-slate-950 px-2 py-1 font-mono text-[11px] text-slate-300 border border-slate-800"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-emerald-400 hover:text-emerald-300"
                >
                  <span>Source / Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Security & Consensus Sandbox */}
        <section id="sandbox" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white">{t.sections.sandbox}</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <PowSimulator title={t.sandbox.powTitle} description={t.sandbox.powDesc} />
            <SecurityInspector title={t.sandbox.cryptoTitle} description={t.sandbox.cryptoDesc} />
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white">{t.sections.experience}</h2>
          </div>

          <div className="space-y-4">
            {t.experience.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-white">{exp.title}</h3>
                    <div className="text-sm text-emerald-400">{exp.org}</div>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Core Focus Areas & Technical Stack */}
        <section className="space-y-5">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white">{t.sections.focus}</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-200"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {[
              'C++20',
              'C',
              'Java',
              'Kotlin',
              'Python',
              'TypeScript',
              'React',
              'Docker',
              'Linux',
              'Git / CI/CD',
              'Penetration Testing',
              'Applied Cryptography',
              'Blockchain Consensus',
              'Simulation & Data Analysis',
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center font-mono text-xs text-slate-500">
        © 2026 Stephanus Darren Hendarmin · München, Germany
      </footer>
    </div>
  );
}
