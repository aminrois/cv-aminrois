"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Copy,
  FileDown,
  Globe,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { Lang, PROFILE, PROJECTS, ProjectItem } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onToggleLang: () => void;
  dark: boolean;
  onToggleDark: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  onToggleLang,
  dark,
  onToggleDark,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0D1320]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "en"
                ? "Search projects, stack (Next.js, Linux, PHP)..."
                : "Cari proyek atau teknologi (Next.js, Linux, PHP)..."
            }
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          <div className="px-2 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {lang === "en" ? "Case Studies" : "Studi Kasus"}
          </div>
          {filteredProjects.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-slate-500">
              {lang === "en" ? "No matching projects found." : "Tidak ada proyek yang cocok."}
            </div>
          ) : (
            filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  onSelectProject(project);
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 dark:text-slate-200 dark:hover:bg-blue-950/50 dark:hover:text-blue-300"
              >
                <div>
                  <div className="font-semibold">{project.title}</div>
                  <div className="font-mono text-[11px] text-slate-400">
                    {project.stack.slice(0, 4).join(" • ")}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            ))
          )}

          <div className="mt-2 border-t border-slate-100 px-2 pb-1 pt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:border-slate-800">
            {lang === "en" ? "Quick Actions" : "Aksi Cepat"}
          </div>

          <a
            href={PROFILE.cvPath}
            download
            onClick={onClose}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
          >
            <FileDown className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>{lang === "en" ? "Download CV (PDF)" : "Unduh CV (PDF)"}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
          >
            <Copy className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>
              {copied
                ? lang === "en"
                  ? "Email copied!"
                  : "Email disalin!"
                : `${lang === "en" ? "Copy email" : "Salin email"} (${PROFILE.email})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onToggleLang();
              onClose();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
          >
            <Globe className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>
              {lang === "en" ? "Switch to Bahasa Indonesia" : "Ganti ke English"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onToggleDark();
              onClose();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
          >
            {dark ? (
              <Sun className="h-4 w-4 text-blue-400" />
            ) : (
              <Moon className="h-4 w-4 text-blue-600" />
            )}
            <span>
              {dark
                ? lang === "en"
                  ? "Switch to Light Mode"
                  : "Ganti ke Mode Terang"
                : lang === "en"
                  ? "Switch to Dark Mode"
                  : "Ganti ke Mode Gelap"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
