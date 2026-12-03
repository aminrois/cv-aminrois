"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileDown,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Server,
  TrendingUp,
} from "lucide-react";
import {
  EDUCATION_AND_TEACHING,
  EXPERIENCES,
  Lang,
  PROFILE,
  PROJECTS,
  ProjectItem,
  TECH_STACK_GROUPS,
  UI_COPY,
} from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { HybridBlueprint } from "./HybridBlueprint";
import { CaseStudyModal } from "./CaseStudyModal";
import { CommandPalette } from "./CommandPalette";

const PILLAR_ICONS = [
  <Code2 key="code" className="h-5 w-5" />,
  <Server key="server" className="h-5 w-5" />,
  <TrendingUp key="trend" className="h-5 w-5" />,
];

export function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      window.localStorage.setItem("ar-theme", next ? "dark" : "light");
      return next;
    });
  };

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === "en" ? "id" : "en";
      window.localStorage.setItem("ar-lang", next);
      return next;
    });
  };

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    []
  );

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#090D16] dark:text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        dark={dark}
        onToggleDark={toggleDark}
        onOpenCmd={() => setCmdOpen(true)}
      />

      {/* HERO */}
      <section className="bg-blueprint relative overflow-hidden border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1 text-xs font-medium text-blue-800 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{UI_COPY.hero.status[lang]}</span>
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {UI_COPY.hero.headlinePrefix[lang]}{" "}
            <span className="text-blue-700 dark:text-blue-400">
              {UI_COPY.hero.headlineAccent[lang]}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {UI_COPY.hero.description[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 transition hover:bg-blue-800"
            >
              <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <FileDown className="h-4 w-4" />
              <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <GitBranch className="h-4 w-4" />
              <span>{PROFILE.githubHandle}</span>
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-4 dark:border-slate-800/80">
            {UI_COPY.hero.stats.map((stat) => (
              <div key={stat.value}>
                <div className="font-mono text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section id="capabilities" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            {UI_COPY.pillars.eyebrow[lang]}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {UI_COPY.pillars.title[lang]}
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {UI_COPY.pillars.items.map((item, idx) => (
              <div
                key={item.title.en}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0D1320]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400">
                    {PILLAR_ICONS[idx]}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc[lang]}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ARCHITECTURE BLUEPRINT */}
      <HybridBlueprint lang={lang} />

      {/* SELECTED CASE STUDIES */}
      <section id="projects" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                {UI_COPY.projects.eyebrow[lang]}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {UI_COPY.projects.title[lang]}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                const label = cat === "All" ? UI_COPY.projects.allFilter[lang] : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
                      isActive
                        ? "bg-blue-700 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-blue-400/50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600/50 hover:shadow-md dark:border-slate-800 dark:bg-[#0D1320] dark:hover:border-blue-500/60"
              >
                <div>
                  {project.screenshots && project.screenshots.length > 0 && (
                    <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                      <img
                        src={project.screenshots[0]}
                        alt={project.title}
                        className="aspect-video w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                      {project.category}
                    </span>
                    {project.location && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {project.location}
                      </span>
                    )}
                  </div>

                  {project.metrics && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.metrics[lang].map((m) => (
                        <span
                          key={m}
                          className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}

                  <h3 className="mt-3 text-lg font-bold text-slate-900 transition group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.subtitle[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                    <span>{UI_COPY.projects.inspectBtn[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section
        id="experience"
        className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            {UI_COPY.experience.eyebrow[lang]}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {UI_COPY.experience.title[lang]}
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D1320]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Briefcase className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {exp.role[lang]}
                        </h3>
                        {exp.badge && (
                          <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {exp.badge[lang]}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {exp.company}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.bullets[lang].map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D1320]">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  <GraduationCap className="h-4 w-4" />
                  <span>{UI_COPY.experience.educationTitle[lang]}</span>
                </div>
                <div className="mt-4 space-y-4">
                  {EDUCATION_AND_TEACHING.map((edu) => (
                    <div
                      key={edu.org}
                      className="border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800"
                    >
                      <div className="font-mono text-xs font-semibold text-slate-400">
                        {edu.period}
                      </div>
                      <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        {edu.title[lang]}
                      </h4>
                      <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                        {edu.org}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {edu.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D1320]">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  {UI_COPY.stack.title[lang]}
                </div>
                <div className="mt-4 space-y-3">
                  {TECH_STACK_GROUPS.map((group) => (
                    <div key={group.label.en}>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {group.label[lang]}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <footer
        id="contact"
        className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 dark:border-slate-800 dark:bg-[#0D1320]">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              {UI_COPY.contact.eyebrow[lang]}
            </p>
            <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {UI_COPY.contact.title[lang]}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {UI_COPY.contact.subtitle[lang]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-500/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>{UI_COPY.contact.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{UI_COPY.contact.copyEmail[lang]}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-500/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={PROFILE.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-500/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <FileDown className="h-4 w-4" />
                <span>{UI_COPY.nav.downloadCv[lang]}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
            <div>
              &copy; 2026 {PROFILE.name} &bull; {PROFILE.location}
            </div>
            <div className="font-mono">
              Built with Next.js, TypeScript &amp; Tailwind CSS
            </div>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        key={selectedProject?.id ?? "none"}
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        lang={lang}
        onToggleLang={toggleLang}
        dark={dark}
        onToggleDark={toggleDark}
        onSelectProject={(project) => setSelectedProject(project)}
      />
    </div>
  );
}
