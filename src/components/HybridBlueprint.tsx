"use client";

import { useState } from "react";
import {
  ArrowRight,
  Cloud,
  Database,
  Globe,
  Monitor,
  Server,
  ShieldCheck,
} from "lucide-react";
import { BLUEPRINT_NODES, Lang, UI_COPY } from "@/data/portfolio";

const NODE_ICONS: Record<string, React.ReactNode> = {
  terminals: <Monitor className="h-5 w-5" />,
  "linux-server": <Server className="h-5 w-5" />,
  "app-db": <Database className="h-5 w-5" />,
  cloudflare: <Cloud className="h-5 w-5" />,
  "remote-owner": <Globe className="h-5 w-5" />,
};

export function HybridBlueprint({ lang }: { lang: Lang }) {
  const [activeId, setActiveId] = useState<string>(BLUEPRINT_NODES[1].id);
  const activeNode =
    BLUEPRINT_NODES.find((node) => node.id === activeId) ?? BLUEPRINT_NODES[0];
  const copy = UI_COPY.blueprint;

  return (
    <section
      id="architecture"
      className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            {copy.eyebrow[lang]}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {copy.title[lang]}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {copy.subtitle[lang]}
          </p>
        </div>

        {/* Interactive Topology Flow */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#0D1320]">
          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between">
            {BLUEPRINT_NODES.map((node, index) => {
              const isActive = node.id === activeId;
              return (
                <div
                  key={node.id}
                  className="flex flex-col items-center gap-3 lg:flex-row lg:flex-1"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`group flex w-full flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                      isActive
                        ? "border-blue-600 bg-blue-50/70 shadow-sm ring-2 ring-blue-600/15 dark:border-blue-500 dark:bg-blue-950/40 dark:ring-blue-500/20"
                        : "border-slate-200 bg-slate-50/50 hover:border-blue-400/60 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50 dark:hover:bg-slate-900"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-blue-700 text-white"
                            : "bg-slate-200/70 text-slate-700 group-hover:bg-blue-100 group-hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-blue-900/50 dark:group-hover:text-blue-300"
                        }`}
                      >
                        {NODE_ICONS[node.id]}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="mt-3">
                      <div className="font-mono text-[11px] font-medium text-blue-700 dark:text-blue-400">
                        {node.layer[lang]}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                        {node.shortLabel}
                      </div>
                    </div>
                  </button>

                  {index < BLUEPRINT_NODES.length - 1 && (
                    <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-slate-400 lg:rotate-0 dark:text-slate-600" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Inspector Panel */}
          <div className="mt-6 grid gap-5 rounded-xl border border-slate-200 bg-slate-50/80 p-5 md:grid-cols-3 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  {activeNode.layer[lang]}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {activeNode.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeNode.summary[lang]}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeNode.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-blue-200/80 bg-blue-50/60 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                <ShieldCheck className="h-4 w-4" />
                <span>{copy.decisionLabel[lang]}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                {activeNode.decision[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
