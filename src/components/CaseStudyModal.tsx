"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  MapPin,
  Smartphone,
  X,
} from "lucide-react";
import { Lang, ProjectItem, UI_COPY } from "@/data/portfolio";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export function CaseStudyModal({ project, lang, onClose }: CaseStudyModalProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (project.screenshots && project.screenshots.length > 1) {
        if (e.key === "ArrowRight") {
          setActiveImgIdx((prev) => (prev + 1) % project.screenshots!.length);
        } else if (e.key === "ArrowLeft") {
          setActiveImgIdx(
            (prev) =>
              (prev - 1 + project.screenshots!.length) %
              project.screenshots!.length
          );
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const copy = UI_COPY.projects.modal;
  const screenshots = project.screenshots ?? [];
  const activeScreenshot = screenshots[activeImgIdx] ?? screenshots[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-[#0D1320]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-8">
          <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            {project.category}
          </span>
          {project.location && (
            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5" />
              {project.location}
            </span>
          )}
          {project.metrics &&
            project.metrics[lang].map((m) => (
              <span
                key={m}
                className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
              >
                {m}
              </span>
            ))}
        </div>

        <h3 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
          {project.subtitle[lang]}
        </p>

        {/* Screenshot Gallery */}
        {screenshots.length > 0 && (
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                {copy.screenshots[lang]}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {activeImgIdx + 1} / {screenshots.length}
              </span>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
              <img
                src={activeScreenshot}
                alt={`${project.title} screenshot ${activeImgIdx + 1}`}
                className="aspect-video w-full object-contain"
              />
              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setActiveImgIdx(
                        (prev) => (prev - 1 + screenshots.length) % screenshots.length
                      )
                    }
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/70 p-1.5 text-white backdrop-blur transition hover:bg-slate-900"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setActiveImgIdx((prev) => (prev + 1) % screenshots.length)
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/70 p-1.5 text-white backdrop-blur transition hover:bg-slate-900"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {screenshots.length > 1 && (
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {screenshots.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`overflow-hidden rounded-lg border-2 transition ${
                      idx === activeImgIdx
                        ? "border-blue-600 ring-2 ring-blue-600/20"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${project.title} thumbnail ${idx + 1}`}
                      className="aspect-video w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-6 space-y-5">
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              {copy.challenge[lang]}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.challenge[lang]}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              {copy.architecture[lang]}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.architecture[lang]}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              {copy.impact[lang]}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.impact[lang]}
            </p>
          </div>

          <div>
            <h4 className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              <Layers className="h-3.5 w-3.5" />
              <span>{copy.stack[lang]}</span>
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {(project.playStoreUrl || (project.repos && project.repos.length > 0)) && (
            <div className="flex flex-wrap gap-2 pt-1">
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>{copy.playStore[lang]}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repos?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/50"
                >
                  <span>github.com/aminrois/{repo.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
