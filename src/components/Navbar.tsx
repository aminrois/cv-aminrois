"use client";

import { FileDown, Moon, Search, Sun, Terminal } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  dark: boolean;
  onToggleDark: () => void;
  onOpenCmd: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  dark,
  onToggleDark,
  onOpenCmd,
}: NavbarProps) {
  const copy = UI_COPY.nav;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090D16]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2.5 font-mono text-sm font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-xs font-extrabold text-white shadow-sm shadow-blue-700/20">
            <Terminal className="h-4 w-4" />
          </span>
          <span>amin.rois</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
          <a href="#capabilities" className="transition hover:text-blue-700 dark:hover:text-blue-400">
            {copy.pillars[lang]}
          </a>
          <a href="#architecture" className="transition hover:text-blue-700 dark:hover:text-blue-400">
            {copy.blueprint[lang]}
          </a>
          <a href="#projects" className="transition hover:text-blue-700 dark:hover:text-blue-400">
            {copy.projects[lang]}
          </a>
          <a href="#experience" className="transition hover:text-blue-700 dark:hover:text-blue-400">
            {copy.experience[lang]}
          </a>
          <a href="#contact" className="transition hover:text-blue-700 dark:hover:text-blue-400">
            {copy.contact[lang]}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCmd}
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-500 transition hover:border-blue-600/40 hover:text-slate-900 sm:flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Cmd+K</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-400"
          >
            {lang === "en" ? "EN" : "ID"}
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-400"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-700/20 transition hover:bg-blue-800"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{copy.downloadCv[lang]}</span>
            <span className="sm:hidden">CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
